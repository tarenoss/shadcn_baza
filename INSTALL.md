# Инструкция по установке Wishlist Manager

## Быстрый старт

### 1. Распакуйте архив

```bash
unzip wishlist-manager-project.zip
cd denis_test
```

### 2. Установка и запуск Backend

```bash
cd backend

# Создайте виртуальное окружение
python3 -m venv venv

# Активируйте виртуальное окружение
# Linux/Mac:
source venv/bin/activate
# Windows:
# venv\Scripts\activate

# Установите зависимости
pip install -r requirements.txt

# Запустите сервер
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend будет доступен по адресу: http://localhost:8000

### 3. Установка и запуск Frontend

Откройте новый терминал:

```bash
cd frontend

# Установите зависимости
npm install

# Запустите dev сервер
npm run dev
```

Frontend будет доступен по адресу: http://localhost:3000

### 4. Вход в систему

1. Откройте браузер: http://localhost:3000
2. Перейдите в админ панель: http://localhost:3000/admin/login
3. Введите учетные данные:
   - **Username**: `admin`
   - **Password**: `admin`

## Структура проекта

```
denis_test/
├── frontend/          # Next.js приложение
├── backend/           # FastAPI приложение
├── README.md          # Основная документация
└── INSTALL.md         # Эта инструкция
```

## Требования

- Node.js 18+ и npm
- Python 3.10+
- pip

## Дополнительная информация

Подробная документация находится в файле `README.md`

## Решение проблем

### Backend не запускается
- Убедитесь, что Python 3.10+ установлен
- Проверьте, что виртуальное окружение активировано
- Установите зависимости: `pip install -r requirements.txt`

### Frontend не запускается
- Убедитесь, что Node.js 18+ установлен
- Установите зависимости: `npm install`
- Проверьте, что порт 3000 свободен

### Ошибка CORS
- Убедитесь, что backend запущен на порту 8000
- Проверьте настройки CORS в `backend/app/main.py`

### Ошибка входа
- Убедитесь, что backend запущен
- Проверьте учетные данные: admin/admin
- Проверьте консоль браузера на наличие ошибок

## Поддержка

При возникновении проблем проверьте:
1. Логи backend в терминале
2. Логи frontend в терминале
3. Консоль браузера (F12)

