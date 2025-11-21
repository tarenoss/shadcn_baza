# Инструкция по публикации на GitHub

## Проект готов к публикации!

Репозиторий инициализирован и все файлы закоммичены.

## Шаги для публикации:

### Вариант 1: Через веб-интерфейс GitHub

1. Откройте https://github.com/new
2. Заполните форму:
   - **Repository name**: `shadcn_baza`
   - **Description**: `SaaS приложение для управления вишлистами на Next.js и FastAPI`
   - **Public** (выберите публичный репозиторий)
   - **НЕ** добавляйте README, .gitignore или лицензию (они уже есть в проекте)
3. Нажмите "Create repository"

4. Затем выполните в терминале:

```bash
cd /home/tarenos/denis_test
git remote add origin https://github.com/YOUR_USERNAME/shadcn_baza.git
git branch -M main
git push -u origin main
```

Замените `YOUR_USERNAME` на ваш GitHub username.

### Вариант 2: Через GitHub CLI (если установлен)

```bash
cd /home/tarenos/denis_test
gh repo create shadcn_baza --public --source=. --remote=origin --push
```

## После публикации

Репозиторий будет доступен по адресу:
`https://github.com/YOUR_USERNAME/shadcn_baza`

## Что включено в репозиторий

✅ Все исходные файлы проекта
✅ Конфигурационные файлы
✅ Документация (README.md, INSTALL.md)
✅ .gitignore с правильными исключениями
✅ Скрипты запуска

## Что исключено (через .gitignore)

❌ node_modules/
❌ venv/
❌ .next/
❌ __pycache__/
❌ *.db (база данных)
❌ .env файлы
❌ Логи и временные файлы

## Примечание

База данных (wishlist.db) не включена в репозиторий для безопасности.
При первом запуске она создастся автоматически с admin пользователем.

