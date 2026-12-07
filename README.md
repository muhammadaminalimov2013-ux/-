# Login и Register с сохранением в Supabase

Простой проект регистрации и входа на HTML/CSS/JavaScript с подключением к базе данных **Supabase**.

## Как настроить и запустить

1. **Создайте проект в Supabase** на [supabase.com](https://supabase.com).
2. **Создайте таблицу в базе данных:**
   - В левом меню Supabase откройте **SQL Editor** → **New query**.
   - Скопируйте код из файла `supabase_setup.sql` и нажмите **Run**.
3. **Отключите подтверждение email (для удобства тестирования):**
   - Откройте **Authentication** → **Providers** → **Email**.
   - Выключите **Confirm email** и нажмите **Save**.
4. **Подключите ключи в `config.js`:**
   - В Supabase откройте **Project Settings** → **API**.
   - Скопируйте **Project URL** и **anon public** ключ и вставьте их в `config.js`.
5. **Откройте сайт:**
   - Запустите `register.html` или `login.html` в браузере (или через расширение Live Server в VS Code).
   - После регистрации пользователь появится в **Authentication → Users** и в таблице **Table Editor → profiles**.
