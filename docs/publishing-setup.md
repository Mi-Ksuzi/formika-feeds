# Автопублікація в Instagram і Facebook: налаштування

Цей документ веде через разові кроки, після яких дописи з таблиці
[Formika · Контент-план](https://docs.google.com/spreadsheets/d/12haNRagkDXsQRpKyKhIk_7VrOAFUPqId1iXspvhuJ34/edit)
публікуються самі, кожні 30 хвилин, без Metricool.

Разом це приблизно година. Ключі ніколи не надсилайте в чат і не кладіть у файли репозиторію:
вони йдуть лише в **секрети GitHub**.

> **Як підключено зараз (30.12.2026).** Усі бренди публікують через системних користувачів Meta,
> ключі яких не зникають після зміни пароля Facebook:
>
> | Акаунт у таблиці | Секрет GitHub | Де ключ |
> |---|---|---|
> | Formika | `META_TOKEN_FORMIKA` | кабінет Formika |
> | Mold Atelier, Formaretta | `META_TOKEN_MOLD_ATELIER` | кабінет MOLD Atelier → Системні користувачі → `publisher`, додаток Content flow |
>
> Новий бренд у кабінеті MOLD Atelier: створити сторінку Facebook, прив'язати Instagram, призначити
> обидва користувачу `publisher` (лише «Контент») і додати рядок у `SYSTEM_USER_ACCOUNTS` (`publisher/meta.py`).
> Перевірити зв'язок без публікації: Actions → «Публікація з контент-плану» → Run workflow з увімкненим dry_run.
> Кроки 3 і 4 нижче — старий спосіб через `META_ACCOUNTS`, для цих брендів не потрібен.

---

## Крок 1. Доступ скрипта до таблиці (Google, ~10 хв)

1. Відкрийте [console.cloud.google.com](https://console.cloud.google.com) під своїм Google-акаунтом.
   Угорі натисніть вибір проєкту → **New project** → назва `Formika Publisher` → **Create**.
   (Цей самий проєкт згодом знадобиться для YouTube.)
2. Меню → **APIs & Services → Library** → знайдіть **Google Sheets API** → **Enable**.
3. Меню → **IAM & Admin → Service Accounts** → **Create service account** → назва `publisher` → **Done**
   (ролі не потрібні).
4. Відкрийте створений акаунт → вкладка **Keys** → **Add key → Create new key → JSON**.
   Завантажиться файл `.json`. Це ключ, бережіть його.
5. Відкрийте цей файл блокнотом і скопіюйте адресу з рядка `"client_email"`
   (виглядає як `publisher@formika-publisher-….iam.gserviceaccount.com`).
6. Відкрийте таблицю «Контент-план» → **Поділитися** → вставте цю адресу → роль **Редактор** →
   зніміть галочку «Повідомити» → **Надіслати**.
7. На GitHub: репозиторій **formika-feeds → Settings → Secrets and variables → Actions**.
   - Вкладка **Secrets** → **New repository secret**: назва `GOOGLE_SERVICE_ACCOUNT_JSON`,
     значення — увесь вміст `.json`-файлу.
   - Вкладка **Variables** → **New repository variable**: назва `CONTENT_SHEET_ID`,
     значення `12haNRagkDXsQRpKyKhIk_7VrOAFUPqId1iXspvhuJ34`.
8. Файл `.json` після цього можна видалити з комп'ютера.

## Крок 2. Перевірити акаунти Instagram (~5 хв)

Для кожного бренду (Formika, Mold Atelier):

- Instagram → Профіль → ☰ → **Тип акаунта та інструменти**: має бути **Професійний** (Бізнес або Автор).
- Instagram має бути прив'язаний до **сторінки Facebook** цього бренду
  (Facebook-сторінка → Налаштування → **Пов'язані акаунти → Instagram**).

## Крок 3. Застосунок Meta (~20 хв)

1. Зайдіть на [developers.facebook.com](https://developers.facebook.com) під своїм Facebook і
   зареєструйтеся як розробник (знадобиться підтвердити телефон).
2. **My Apps → Create App**. Назва `Formika Publisher`.
   Сценарій використання: оберіть керування сторінкою та контентом Instagram
   (у Meta він називається приблизно *«Manage everything on your Page»* і
   *«Manage messaging & content on Instagram»*; якщо таких немає, оберіть **Other → Business**).
3. **App settings → Basic**:
   - Privacy Policy URL: `https://mi-ksuzi.github.io/formika-feeds/privacy/`
   - User data deletion → Data deletion instructions URL: той самий
   - Category: Business and pages → **Save changes**.
4. Застосунок лишається в режимі розробки (**Development**). Для публікації у власні акаунти
   цього достатньо, перевірка Meta (App Review) не потрібна, бо ви адміністраторка застосунку.
5. Відкрийте [Graph API Explorer](https://developers.facebook.com/tools/explorer/):
   - праворуч **Meta App** → `Formika Publisher`;
   - **User or Page** → *User Token*;
   - у **Permissions** додайте: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`,
     `instagram_basic`, `instagram_content_publish`, `business_management`;
   - **Generate Access Token** → у вікні Facebook оберіть обидві сторінки і обидва Instagram → дозволити;
   - скопіюйте токен із поля **Access Token** (він короткий, діє ~1 годину, тож одразу до кроку 4).

## Крок 4. Постійні токени (~5 хв)

Потрібен Python 3 на комп'ютері (якщо немає: [python.org/downloads](https://www.python.org/downloads/),
при встановленні поставте галочку *Add python.exe to PATH*).

1. Завантажте файл [`publisher/meta_setup.py`](../publisher/meta_setup.py) (кнопка *Download raw file*).
2. У папці з файлом: Shift + правий клік → **Відкрити в терміналі** → `python meta_setup.py`.
3. Введіть App ID і App Secret (developers.facebook.com → ваш застосунок → **App settings → Basic**)
   і токен із кроку 3. Символи секрету й токена на екрані не відображаються, так і має бути.
4. Скрипт виведе JSON зі сторінками. Перейменуйте ключі так, як у стовпці «Акаунт» таблиці:

   ```json
   {
     "Formika":      {"page_id": "…", "page_token": "…", "ig_id": "…"},
     "Mold Atelier": {"page_id": "…", "page_token": "…", "ig_id": "…"}
   }
   ```

5. GitHub → **Settings → Secrets and variables → Actions → New repository secret**:
   назва `META_ACCOUNTS`, значення — увесь цей JSON.

Токен сторінки не має терміну дії. Він перестане працювати, лише якщо змінити пароль Facebook
або забрати доступ у застосунку: тоді просто повторіть кроки 3–4.

## Крок 5. Перший тест

1. GitHub → вкладка **Actions** → **Публікація з контент-плану** → **Run workflow**,
   галочка «Лише перевірити» стоїть → **Run**. У журналі має бути `Готово: опубліковано 0, помилок 0`.
2. Справжній тест найбезпечніше зробити сторіс, вона зникне за добу:
   у рядку `test-001` поставте Формат **Сторіс**, дату й час на найближчі хвилини, статус **Погоджено**.
   Протягом пів години в рядку з'явиться «Опубліковано» і посилання, або «Помилка» з причиною.

---

## Як користуватися щодня

| Стовпець | Що писати |
| --- | --- |
| Дата і час (Київ) | `2026-12-15 10:00` |
| Акаунт | Formika або Mold Atelier |
| Платформа | Instagram або Facebook (один рядок = одна платформа) |
| Формат | Рілс, Карусель, Фото, Сторіс, Допис (Допис без медіа лише для Facebook) |
| Хук, Текст, Хештеги | склеюються в підпис через порожній рядок |
| Медіа | публічні посилання, кожне з нового рядка; для каруселі до 10 |
| Обкладинка рілсу | посилання на JPG, необов'язково |
| Статус | публікується лише **Погоджено** |

Статуси, які ставить скрипт: **Публікується** → **Опубліковано** (+ посилання) або **Помилка** (+ причина в «Примітці»).
Щоб повторити після помилки, виправте рядок і знову поставте «Погоджено».

Захисні правила:
- не більше 5 публікацій за один запуск;
- якщо час публікації минув більш як 12 годин тому (наприклад, ви погодили старий рядок),
  скрипт не публікує, а ставить «Помилка»: змініть дату, і допис вийде;
- якщо медіа ще не відкривається за посиланням (GitHub Pages оновлюється 1–3 хвилини), скрипт чекає наступного запуску.

### Де лежать медіа

Готові файли кладуться в репозиторій у папку `publish/<дата>-<тема>/`, і через хвилину вони доступні як
`https://mi-ksuzi.github.io/formika-feeds/publish/<дата>-<тема>/1.jpg`. Цю частину робить Claude,
коли готує допис.

Вимоги Instagram: фото тільки **JPG**; рілс **MP4** (H.264 + AAC), вертикальний 1080×1920; карусель
обрізається за пропорцією першого кадру, тому всі слайди робимо 1080×1350.

### Обмеження

- GitHub запускає розклад із затримкою 5–15 хвилин: допис на 10:00 вийде приблизно між 10:05 і 10:40.
- Instagram дозволяє до 100 публікацій через API за добу на акаунт.
- Через API не можна додати музику з бібліотеки Instagram, позначки товарів і фільтри: музику вшиваємо у відео.
