# Wishlist Manager - SaaS приложение для управления вишлистами

Современное SaaS приложение для управления вишлистами с красивым интерфейсом на базе Next.js, shadcn/ui и FastAPI.

## Технологии

### Frontend
- **Next.js 15** с App Router
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** компоненты (включая dashboard-01)
- **React Hook Form** для форм
- **Zod** для валидации
- **Axios** для API запросов

### Backend
- **FastAPI** (Python)
- **SQLAlchemy** для работы с БД
- **SQLite** база данных
- **JWT** аутентификация
- **Pydantic** для валидации

## Структура проекта

```
denis_test/
├── frontend/          # Next.js приложение
├── backend/           # FastAPI приложение
└── README.md
```

## Установка и запуск

### Предварительные требования

- Node.js 18+ и npm
- Python 3.10+
- pip

### Backend

1. Перейдите в папку backend:
```bash
cd backend
```

2. Создайте виртуальное окружение (рекомендуется):
```bash
python -m venv venv
source venv/bin/activate  # На Windows: venv\Scripts\activate
```

3. Установите зависимости:
```bash
pip install -r requirements.txt
```

4. Запустите сервер:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend будет доступен по адресу: http://localhost:8000

API документация: http://localhost:8000/docs

### Frontend

1. Перейдите в папку frontend:
```bash
cd frontend
```

2. Установите зависимости:
```bash
npm install
```

3. Создайте файл `.env.local` (опционально):
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. Запустите dev сервер:
```bash
npm run dev
```

Frontend будет доступен по адресу: http://localhost:3000

## Использование

### Вход в админ панель

1. Откройте http://localhost:3000
2. Перейдите в админ панель: http://localhost:3000/admin/login
3. Введите учетные данные:
   - **Имя пользователя**: `admin`
   - **Пароль**: `admin`

### Функциональность

#### Управление пользователями
- Просмотр списка всех пользователей
- Создание новых пользователей
- Редактирование пользователей
- Удаление пользователей
- Управление статусом активности пользователей

#### Управление вишлистами
- Просмотр списка всех вишлистов
- Создание новых вишлистов
- Редактирование вишлистов
- Удаление вишлистов
- Фильтрация вишлистов по пользователям

## API Endpoints

### Аутентификация
- `POST /api/auth/login` - Вход в систему
- `POST /api/auth/logout` - Выход из системы
- `GET /api/auth/me` - Информация о текущем пользователе

### Пользователи
- `GET /api/users` - Список пользователей
- `GET /api/users/{id}` - Получить пользователя
- `POST /api/users` - Создать пользователя
- `PUT /api/users/{id}` - Обновить пользователя
- `DELETE /api/users/{id}` - Удалить пользователя
- `GET /api/users/{id}/wishlists` - Вишлисты пользователя

### Вишлисты
- `GET /api/wishlists` - Список вишлистов (с фильтром `?user_id=1`)
- `GET /api/wishlists/{id}` - Получить вишлист
- `POST /api/wishlists` - Создать вишлист
- `PUT /api/wishlists/{id}` - Обновить вишлист
- `DELETE /api/wishlists/{id}` - Удалить вишлист

## База данных

База данных SQLite создается автоматически при первом запуске бэкенда в файле `backend/wishlist.db`.

### Модели данных

- **User** - Пользователи системы
- **Wishlist** - Вишлисты
- **WishlistItem** - Элементы вишлистов (для будущего расширения)

## Разработка

### Добавление новых компонентов shadcn/ui

```bash
cd frontend
npx shadcn@latest add [component-name]
```

### Миграции базы данных

В текущей версии таблицы создаются автоматически. Для продакшена рекомендуется использовать Alembic для миграций.

## Безопасность

⚠️ **Важно для продакшена:**
- Измените `SECRET_KEY` в `backend/app/auth.py`
- Используйте переменные окружения для конфигурации
- Настройте HTTPS
- Используйте сильные пароли для admin пользователя
- Настройте CORS для конкретных доменов

## Лицензия

MIT

