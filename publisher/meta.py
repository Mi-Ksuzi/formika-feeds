"""Публікація в Instagram і на сторінку Facebook через офіційний Graph API від Meta.

Використовується вхід через Facebook (Page access token): один токен сторінки
публікує і на сторінку, і в прив'язаний до неї професійний акаунт Instagram.
Медіа мають бути доступні за публічним посиланням (наприклад, GitHub Pages).
"""
from __future__ import annotations

import json
import os
import time

import requests

GRAPH_VERSION = os.environ.get("META_GRAPH_VERSION", "v24.0")
GRAPH = f"https://graph.facebook.com/{GRAPH_VERSION}"
RUPLOAD = f"https://rupload.facebook.com/video-upload/{GRAPH_VERSION}"

VIDEO_EXT = (".mp4", ".mov", ".m4v")


class MetaError(RuntimeError):
    pass


def is_video(url: str) -> bool:
    return url.lower().split("?")[0].endswith(VIDEO_EXT)


def _check(r: requests.Response) -> dict:
    try:
        data = r.json()
    except ValueError:
        r.raise_for_status()
        raise MetaError(f"Незрозуміла відповідь Meta: {r.text[:200]}")
    if "error" in data:
        e = data["error"]
        raise MetaError(f"Meta: {e.get('message')} (code {e.get('code')}, subcode {e.get('error_subcode')})")
    r.raise_for_status()
    return data


class Account:
    """Один бренд: сторінка Facebook + прив'язаний Instagram."""

    def __init__(self, page_id: str, page_token: str, ig_id: str | None):
        self.page_id = page_id
        self.token = page_token
        self.ig_id = ig_id
        self.http = requests.Session()

    # ---------- службове ----------
    def _get(self, path: str, **params) -> dict:
        params["access_token"] = self.token
        return _check(self.http.get(f"{GRAPH}/{path}", params=params, timeout=60))

    def _post(self, path: str, **data) -> dict:
        data["access_token"] = self.token
        return _check(self.http.post(f"{GRAPH}/{path}", data=data, timeout=120))

    def check(self) -> str:
        """Читає ім'я сторінки й профілю: доводить, що ключ чинний. Нічого не публікує."""
        try:
            page = self._get(self.page_id, fields="name").get("name")
            ig = "@" + self._get(self.ig_id, fields="username")["username"] if self.ig_id else "немає"
            return f"Facebook «{page}», Instagram {ig}"
        except MetaError as e:
            return f"не відповідає ({e})"
        except requests.RequestException as e:
            return f"не відповідає ({e.__class__.__name__})"

    # ---------- Instagram ----------
    def _ig_wait(self, container_id: str, timeout: int = 600) -> None:
        """Чекаємо, поки Instagram обробить відео в контейнері."""
        start = time.time()
        while True:
            st = self._get(container_id, fields="status_code,status")
            code = st.get("status_code")
            if code in ("FINISHED", "PUBLISHED"):
                return
            if code in ("ERROR", "EXPIRED"):
                raise MetaError(f"Instagram не обробив медіа: {st.get('status')}")
            if time.time() - start > timeout:
                raise MetaError("Instagram обробляє відео довше 10 хвилин, спробуємо наступного разу")
            time.sleep(10)

    def _ig_publish(self, container_id: str) -> str:
        media_id = self._post(f"{self.ig_id}/media_publish", creation_id=container_id)["id"]
        try:
            return self._get(media_id, fields="permalink").get("permalink") or media_id
        except MetaError:
            return media_id

    def ig_post(self, fmt: str, media: list[str], caption: str, cover: str = "") -> str:
        if not self.ig_id:
            raise MetaError("Для цього акаунта не вказано ig_id у META_ACCOUNTS")
        if not media:
            raise MetaError("Instagram не публікує без фото чи відео")

        if fmt == "reel":
            params = dict(media_type="REELS", video_url=media[0], caption=caption, share_to_feed="true")
            if cover:
                params["cover_url"] = cover
            cid = self._post(f"{self.ig_id}/media", **params)["id"]
            self._ig_wait(cid)
            return self._ig_publish(cid)

        if fmt == "story":
            url = media[0]
            params = dict(media_type="STORIES")
            params["video_url" if is_video(url) else "image_url"] = url
            cid = self._post(f"{self.ig_id}/media", **params)["id"]
            # фото теж обробляються не миттєво: без очікування Meta інколи
            # відповідає «Media ID is not available» (code 9007)
            self._ig_wait(cid)
            return self._ig_publish(cid)

        if fmt == "photo" and len(media) == 1:
            if is_video(media[0]):
                raise MetaError("Формат «Фото», а посилання веде на відео: оберіть «Рілс»")
            cid = self._post(f"{self.ig_id}/media", image_url=media[0], caption=caption)["id"]
            self._ig_wait(cid)
            return self._ig_publish(cid)

        if fmt in ("carousel", "photo"):
            if len(media) > 10:
                raise MetaError("У каруселі Instagram не більше 10 фото чи відео")
            children = []
            for url in media:
                if is_video(url):
                    cid = self._post(f"{self.ig_id}/media", media_type="VIDEO", video_url=url, is_carousel_item="true")["id"]
                    self._ig_wait(cid)
                else:
                    cid = self._post(f"{self.ig_id}/media", image_url=url, is_carousel_item="true")["id"]
                children.append(cid)
            parent = self._post(
                f"{self.ig_id}/media", media_type="CAROUSEL", children=",".join(children), caption=caption
            )["id"]
            self._ig_wait(parent)
            return self._ig_publish(parent)

        raise MetaError(f"Instagram не підтримує формат «{fmt}» через API: оберіть Рілс, Карусель, Фото або Сторіс")

    def ig_publishing_quota(self) -> dict:
        return self._get(f"{self.ig_id}/content_publishing_limit", fields="quota_usage,config")

    # ---------- Facebook ----------
    def _fb_reel(self, video_url: str, description: str) -> str:
        start = self._post(f"{self.page_id}/video_reels", upload_phase="start")
        video_id = start["video_id"]
        r = self.http.post(
            f"{RUPLOAD}/{video_id}",
            headers={"Authorization": f"OAuth {self.token}", "file_url": video_url},
            timeout=300,
        )
        _check(r)
        self._post(
            f"{self.page_id}/video_reels",
            upload_phase="finish",
            video_id=video_id,
            video_state="PUBLISHED",
            description=description,
        )
        return f"https://www.facebook.com/reel/{video_id}"

    def fb_post(self, fmt: str, media: list[str], caption: str) -> str:
        if fmt == "reel":
            if not media or not is_video(media[0]):
                raise MetaError("Для рілсу потрібне посилання на .mp4")
            return self._fb_reel(media[0], caption)

        if fmt == "story":
            if not media:
                raise MetaError("Для сторіс потрібне фото")
            if is_video(media[0]):
                raise MetaError("Відео-сторіс у Facebook поки не підтримано скриптом: опублікуйте як рілс")
            photo_id = self._post(f"{self.page_id}/photos", url=media[0], published="false")["id"]
            res = self._post(f"{self.page_id}/photo_stories", photo_id=photo_id)
            return f"https://www.facebook.com/{res.get('post_id', self.page_id)}"

        if not media:  # текстовий допис
            res = self._post(f"{self.page_id}/feed", message=caption)
            return f"https://www.facebook.com/{res['id']}"

        videos = [u for u in media if is_video(u)]
        if videos:
            if len(media) > 1:
                raise MetaError("Facebook не змішує відео з фото в одному дописі: розділіть на два рядки")
            res = self._post(f"{self.page_id}/videos", file_url=videos[0], description=caption)
            return f"https://www.facebook.com/{self.page_id}/videos/{res['id']}"

        if len(media) == 1:
            res = self._post(f"{self.page_id}/photos", url=media[0], caption=caption)
            return f"https://www.facebook.com/{res.get('post_id', res['id'])}"

        attached = []
        for url in media:
            pid = self._post(f"{self.page_id}/photos", url=url, published="false")["id"]
            attached.append({"media_fbid": pid})
        res = self._post(f"{self.page_id}/feed", message=caption, attached_media=json.dumps(attached))
        return f"https://www.facebook.com/{res['id']}"


# Бренди, підключені через системного користувача бізнесу (вічний токен).
# Значення: (ID сторінки Facebook, назва секрету з токеном системного користувача).
SYSTEM_USER_ACCOUNTS = {
    "Formika": ("586806664513063", "META_TOKEN_FORMIKA"),
    "Formaretta": ("1595965596929607", "META_TOKEN_FORMARETTA"),
}


def account_from_system_token(page_id: str, system_token: str) -> Account:
    """Отримує токен сторінки та ID Instagram за токеном системного користувача."""
    r = requests.get(
        f"{GRAPH}/{page_id}",
        params={"fields": "access_token,instagram_business_account", "access_token": system_token},
        timeout=60,
    )
    data = _check(r)
    if "access_token" not in data:
        raise MetaError(f"Системний користувач не має доступу до сторінки {page_id}")
    ig = (data.get("instagram_business_account") or {}).get("id")
    return Account(page_id, data["access_token"], ig)


def _page_token(page_id: str, token: str) -> str:
    """Якщо в секреті лежить токен користувача, а не сторінки, обмінює його на токен сторінки.
    Без цього пости на Facebook-сторінку (зокрема каруселі) падають з (#200)."""
    try:
        r = requests.get(f"{GRAPH}/{page_id}", params={"fields": "access_token", "access_token": token}, timeout=60)
        if r.ok and r.json().get("access_token"):
            return r.json()["access_token"]
    except (requests.RequestException, ValueError):
        pass
    return token


def load_accounts(raw: str | None = None) -> dict[str, Account]:
    """META_ACCOUNTS — JSON на кшталт:
    {"Formika": {"page_id": "...", "page_token": "...", "ig_id": "..."},
     "Mold Atelier": {...}}
    Ключі мають збігатися зі значеннями стовпця «Акаунт» у таблиці.
    Додатково: бренди з SYSTEM_USER_ACCOUNTS, якщо задано їхній секрет.
    """
    data = json.loads(raw or os.environ.get("META_ACCOUNTS", "{}") or "{}")
    accounts = {
        name.strip().lower(): Account(v["page_id"], _page_token(v["page_id"], v["page_token"]), v.get("ig_id"))
        for name, v in data.items()
    }
    for name, (page_id, env) in SYSTEM_USER_ACCOUNTS.items():
        if name.lower() in accounts:
            continue
        own = os.environ.get(env, "").strip()
        # Без власного секрету пробуємо ключі інших брендів: ключ користувача
        # може мати доступ і до цієї сторінки.
        tokens = [own] if own else list(dict.fromkeys(v["page_token"] for v in data.values()))
        reason = "немає ключа"
        for token in tokens:
            try:
                accounts[name.lower()] = account_from_system_token(page_id, token)
                break
            except (MetaError, requests.RequestException) as e:
                # текст винятків requests містить адресу з токеном, тому його не друкуємо
                reason = str(e) if isinstance(e, MetaError) else e.__class__.__name__
        else:
            print(f"! {name}: не вдалося підключити ({reason})")
    return accounts
