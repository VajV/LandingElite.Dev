# ELITE.DEV Landing

Премиальный лендинг агентства с формой заявок, отправкой уведомлений в Telegram и сохранением лидов в Supabase.

## Стек

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP
- Three.js / React Three Fiber
- Telegram Bot API
- Supabase REST API

## Запуск локально

```bash
npm install
npm run dev
```

Сайт откроется на:

```text
http://localhost:3000
```

## Переменные окружения

Создай файл `.env.local` в корне проекта и заполни значения:

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

После изменения `.env.local` нужно перезапустить dev-сервер.

## Telegram

Заявки отправляются через API route:

```text
POST /api/leads
```

Нужны:

- `TELEGRAM_BOT_TOKEN` — токен бота из BotFather
- `TELEGRAM_CHAT_ID` — ID пользователя или группы, куда приходят заявки

## Supabase

Создай таблицу `leads` через SQL Editor:

```sql
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact text not null,
  message text not null,
  service text,
  status text not null default 'new',
  source text not null default 'landing',
  created_at timestamptz not null default now()
);
```

Если таблица уже создана без поля `service`, выполни:

```sql
alter table leads
add column if not exists service text;
```

## Как работает заявка

1. Пользователь выбирает услугу в блоке услуг.
2. Открывается модальное окно с подробным описанием.
3. После выбора услуга подставляется в форму.
4. Форма отправляет данные в `/api/leads`.
5. API сохраняет заявку в Supabase.
6. API отправляет уведомление в Telegram.

## Антиспам

На сервере включено ограничение:

```text
1 заявка с одного IP раз в 30 секунд
```

На клиенте также есть локальная блокировка повторной отправки на 30 секунд.

## Деплой на Vercel

1. Залей проект в GitHub.
2. Создай проект на Vercel.
3. Добавь env-переменные в Vercel Project Settings.
4. Запусти деплой.
5. Проверь отправку заявки на production-домене.

## Что заменить перед передачей клиенту

- Реальные ссылки Instagram/VK/GitHub в `Footer.tsx`
- Тексты услуг в `ServicesGrid.tsx`
- Telegram bot token и chat id
- Supabase project URL и secret key
- Домен и SEO-метаданные
