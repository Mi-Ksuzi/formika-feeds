"""Разовий помічник: отримати постійні токени сторінок Facebook і ID Instagram.

Запускати на своєму комп'ютері (потрібен лише Python 3, без додаткових бібліотек):

    python meta_setup.py

Скрипт попросить App ID, App Secret і короткий токен користувача з Graph API Explorer,
обміняє його на довгостроковий і виведе готовий JSON для секрету META_ACCOUNTS.
Токен сторінки, отриманий із довгострокового токена користувача, не має терміну дії
(перестає діяти, лише якщо змінити пароль Facebook або забрати доступ у застосунку).

Нічого не зберігає на диск і нікуди не надсилає, крім graph.facebook.com.
"""
import getpass
import json
import urllib.parse
import urllib.request

GRAPH = "https://graph.facebook.com/v24.0"


def get(path: str, **params) -> dict:
    url = f"{GRAPH}/{path}?{urllib.parse.urlencode(params)}"
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = json.load(e)
        raise SystemExit(f"Помилка Meta: {body.get('error', {}).get('message', body)}")


def main() -> None:
    print("Дані беруться на developers.facebook.com → Мої застосунки → ваш застосунок → Налаштування → Основне.\n")
    app_id = input("App ID: ").strip()
    app_secret = getpass.getpass("App Secret (не відображається): ").strip()
    short = getpass.getpass("Токен користувача з Graph API Explorer (не відображається): ").strip()

    long_user = get(
        "oauth/access_token",
        grant_type="fb_exchange_token",
        client_id=app_id,
        client_secret=app_secret,
        fb_exchange_token=short,
    )["access_token"]

    pages = get(
        "me/accounts",
        access_token=long_user,
        fields="name,id,access_token,instagram_business_account{id,username}",
        limit=100,
    ).get("data", [])
    if not pages:
        raise SystemExit("Не знайдено жодної сторінки. Перевірте, що в Explorer ви обрали свої сторінки і дозволи.")

    result = {}
    print("\nЗнайдені сторінки:")
    for p in pages:
        ig = p.get("instagram_business_account") or {}
        print(f"  • {p['name']} (сторінка {p['id']}) → Instagram: @{ig.get('username', '— не прив’язано')}")
        result[p["name"]] = {"page_id": p["id"], "page_token": p["access_token"], "ig_id": ig.get("id")}

    print(
        "\nПерейменуйте ключі на «Formika» і «Mold Atelier» (як у стовпці «Акаунт» таблиці),"
        "\nприберіть зайві сторінки і вставте весь JSON у секрет META_ACCOUNTS на GitHub:\n"
    )
    print(json.dumps(result, ensure_ascii=False, indent=2))
    print("\nНе пересилайте цей текст у чати і не зберігайте у файлах репозиторію.")


if __name__ == "__main__":
    main()
