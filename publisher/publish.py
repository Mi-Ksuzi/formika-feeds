"""Публікує погоджені рядки з таблиці «Контент-план».

Запуск:  python -m publisher.publish [--dry-run] [--row 5]

Що робить:
1. Читає таблицю (CONTENT_SHEET_ID) через сервісний акаунт Google.
2. Бере рядки зі статусом «Погоджено», чий час уже настав (київський час).
3. Перевіряє, що медіа відкриваються за посиланнями.
4. Ставить статус «Публікується», публікує через Graph API,
   потім пише «Опубліковано» і посилання або «Помилка» і причину.
"""
from __future__ import annotations

import argparse
import os
import sys
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

import requests

from . import sheet as S
from .meta import MetaError, load_accounts

KYIV = ZoneInfo("Europe/Kyiv")

STATUS_APPROVED = "Погоджено"
STATUS_WORKING = "Публікується"
STATUS_DONE = "Опубліковано"
STATUS_ERROR = "Помилка"

FORMATS = {
    "рілс": "reel",
    "reel": "reel",
    "карусель": "carousel",
    "фото": "photo",
    "сторіс": "story",
    "допис": "post",
}

MAX_PER_RUN = int(os.environ.get("MAX_POSTS_PER_RUN", "5"))
STALE_HOURS = float(os.environ.get("STALE_HOURS", "12"))
IG_CAPTION_LIMIT = 2200
IG_HASHTAG_LIMIT = 30


def parse_when(value: str) -> datetime | None:
    value = value.strip()
    for fmt in ("%Y-%m-%d %H:%M", "%Y-%m-%d %H:%M:%S", "%d.%m.%Y %H:%M", "%d.%m.%Y %H:%M:%S", "%Y-%m-%d"):
        try:
            return datetime.strptime(value, fmt).replace(tzinfo=KYIV)
        except ValueError:
            continue
    return None


def build_caption(row: S.Row) -> str:
    parts = [row.get(S.COL_HOOK), row.get(S.COL_TEXT), row.get(S.COL_TAGS)]
    return "\n\n".join(p for p in parts if p)


def media_list(row: S.Row) -> list[str]:
    raw = row.get(S.COL_MEDIA).replace(",", "\n").split()
    return [u.strip() for u in raw if u.strip().startswith("http")]


def check_urls(urls: list[str]) -> str | None:
    for u in urls:
        try:
            r = requests.head(u, allow_redirects=True, timeout=30)
            if r.status_code >= 400:
                return f"медіа ще не відкривається ({r.status_code}): {u}"
        except requests.RequestException as e:
            return f"медіа не відкривається: {u} ({e.__class__.__name__})"
    return None


def validate(row: S.Row, fmt: str, platform: str, caption: str, media: list[str]) -> str | None:
    if platform == "instagram":
        if len(caption) > IG_CAPTION_LIMIT:
            return f"текст довший за {IG_CAPTION_LIMIT} символів ({len(caption)})"
        if caption.count("#") > IG_HASHTAG_LIMIT:
            return f"більше {IG_HASHTAG_LIMIT} хештегів"
        if not media:
            return "немає посилання на медіа"
    if fmt == "post" and platform == "instagram":
        return "у Instagram немає текстових дописів: оберіть Фото, Карусель або Рілс"
    return None


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="лише показати, що було б опубліковано")
    ap.add_argument("--row", type=int, help="опублікувати лише цей рядок (номер у таблиці)")
    args = ap.parse_args()

    sh = S.Sheet(os.environ["CONTENT_SHEET_ID"], tab=os.environ.get("CONTENT_SHEET_TAB", "План"))
    accounts = load_accounts()
    if args.dry_run:
        for name, acc in accounts.items():
            print(f"Акаунт {name}: {acc.check()}")
    now = datetime.now(KYIV)
    done = 0
    failed = 0

    for row in sh.rows():
        if args.row and row.number != args.row:
            continue
        if row.get(S.COL_STATUS) != STATUS_APPROVED:
            continue
        label = f"рядок {row.number} ({row.get(S.COL_ID) or row.get('Тема')})"

        when = parse_when(row.get(S.COL_WHEN))
        if when is None:
            print(f"· {label}: не вказано або не розпізнано дату, пропускаю")
            continue
        if when > now and not args.row:
            continue
        if now - when > timedelta(hours=STALE_HOURS) and not args.row:
            msg = f"час публікації минув більш як {STALE_HOURS:g} год тому; змініть дату, щоб опублікувати"
            print(f"! {label}: {msg}")
            if not args.dry_run:
                sh.update(row, {S.COL_STATUS: STATUS_ERROR, S.COL_NOTE: msg})
            continue
        if done >= MAX_PER_RUN:
            print(f"· ліміт {MAX_PER_RUN} публікацій за запуск, решта наступного разу")
            break

        platform = row.get(S.COL_PLATFORM).lower()
        fmt = FORMATS.get(row.get(S.COL_FORMAT).lower())
        account = accounts.get(row.get(S.COL_ACCOUNT).lower())
        caption = build_caption(row)
        media = media_list(row)
        cover = row.get(S.COL_COVER)

        problem = None
        if account is None:
            problem = f"акаунт «{row.get(S.COL_ACCOUNT)}» не налаштований у META_ACCOUNTS"
        elif platform not in ("instagram", "facebook"):
            problem = f"платформа «{row.get(S.COL_PLATFORM)}» ще не підключена"
        elif fmt is None:
            problem = f"невідомий формат «{row.get(S.COL_FORMAT)}»"
        else:
            problem = validate(row, fmt, platform, caption, media)
        if problem:
            print(f"! {label}: {problem}")
            if not args.dry_run:
                sh.update(row, {S.COL_STATUS: STATUS_ERROR, S.COL_NOTE: problem})
            failed += 1
            continue

        not_ready = check_urls(media + ([cover] if cover else []))
        if not_ready:
            # Найчастіше GitHub Pages ще не оновився після завантаження: пробуємо наступного запуску.
            print(f"· {label}: {not_ready}; спробую наступного разу")
            if not args.dry_run:
                sh.update(row, {S.COL_NOTE: f"Чекаю: {not_ready}"})
            continue

        print(f"→ {label}: {platform} / {fmt}, медіа: {len(media)}, текст: {len(caption)} симв.")
        if args.dry_run:
            continue

        sh.update(row, {S.COL_STATUS: STATUS_WORKING, S.COL_NOTE: ""})
        try:
            if platform == "instagram":
                link = account.ig_post(fmt, media, caption, cover)
            else:
                link = account.fb_post(fmt, media, caption)
        except (MetaError, requests.RequestException) as e:
            print(f"! {label}: {e}")
            sh.update(row, {S.COL_STATUS: STATUS_ERROR, S.COL_NOTE: str(e)[:500]})
            failed += 1
            continue

        stamp = datetime.now(KYIV).strftime("%Y-%m-%d %H:%M")
        sh.update(row, {S.COL_STATUS: STATUS_DONE, S.COL_LINK: link, S.COL_NOTE: f"Опубліковано {stamp}"})
        print(f"✓ {label}: {link}")
        done += 1

    print(f"Готово: опубліковано {done}, помилок {failed}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
