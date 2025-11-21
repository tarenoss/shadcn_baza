#!/bin/bash

# Скрипт для запуска FastAPI сервера

echo "Запуск FastAPI сервера..."
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

