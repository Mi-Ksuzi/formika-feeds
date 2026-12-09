"""Читання і запис таблиці «Контент-план» через Google Sheets API (сервісний акаунт)."""
from __future__ import annotations

import json
import os
from dataclasses import dataclass, field

import google.auth.transport.requests
from google.oauth2 import service_account

SCOPES = ["https://www.googleapis.com/auth/spreadsheets"]
API = "https://sheets.googleapis.com/v4/spreadsheets"

# Назви стовпців у першому рядку таблиці. Скрипт шукає їх за назвою,
# тож порядок стовпців можна міняти, а нові стовпці додавати.
COL_ID = "ID"
COL_WHEN = "Дата і час (Київ)"
COL_ACCOUNT = "Акаунт"
COL_PLATFORM = "Платформа"
COL_FORMAT = "Формат"
COL_HOOK = "Хук"
COL_TEXT = "Текст"
COL_TAGS = "Хештеги"
COL_MEDIA = "Медіа (посилання, кожне з нового рядка)"
COL_COVER = "Обкладинка рілсу"
COL_STATUS = "Статус"
COL_LINK = "Посилання на допис"
COL_NOTE = "Примітка"

REQUIRED = [COL_WHEN, COL_ACCOUNT, COL_PLATFORM, COL_FORMAT, COL_MEDIA, COL_STATUS, COL_LINK, COL_NOTE]


@dataclass
class Row:
    number: int  # номер рядка в таблиці (1 = заголовок)
    values: dict[str, str] = field(default_factory=dict)

    def get(self, col: str) -> str:
        return (self.values.get(col) or "").strip()


def _col_letter(index: int) -> str:
    letters = ""
    index += 1
    while index:
        index, rem = divmod(index - 1, 26)
        letters = chr(65 + rem) + letters
    return letters


class Sheet:
    def __init__(self, sheet_id: str, tab: str = "План", credentials_json: str | None = None):
        info = json.loads(credentials_json or os.environ["GOOGLE_SERVICE_ACCOUNT_JSON"])
        self.creds = service_account.Credentials.from_service_account_info(info, scopes=SCOPES)
        self.session = google.auth.transport.requests.AuthorizedSession(self.creds)
        self.sheet_id = sheet_id
        self.tab = tab
        self.header: list[str] = []

    def rows(self) -> list[Row]:
        r = self.session.get(
            f"{API}/{self.sheet_id}/values/{self.tab}",
            params={"valueRenderOption": "FORMATTED_VALUE"},
        )
        r.raise_for_status()
        data = r.json().get("values", [])
        if not data:
            return []
        self.header = [h.strip() for h in data[0]]
        missing = [c for c in REQUIRED if c not in self.header]
        if missing:
            raise RuntimeError(f"У таблиці бракує стовпців: {', '.join(missing)}")
        out = []
        for i, raw in enumerate(data[1:], start=2):
            out.append(Row(number=i, values={h: (raw[j] if j < len(raw) else "") for j, h in enumerate(self.header)}))
        return out

    def update(self, row: Row, changes: dict[str, str]) -> None:
        body = {"valueInputOption": "RAW", "data": []}
        for col, value in changes.items():
            letter = _col_letter(self.header.index(col))
            body["data"].append({"range": f"{self.tab}!{letter}{row.number}", "values": [[value]]})
            row.values[col] = value
        r = self.session.post(f"{API}/{self.sheet_id}/values:batchUpdate", json=body)
        r.raise_for_status()
