# PlanetMT

**PlanetMT** — интерактивная планетарная модель Солнечной системы, созданная на HTML, CSS и JavaScript.

## Возможности

- Регулировка количества планет: от 1 до 12.
- Регулировка скорости обращения планет: от 0 до 5×.
- Пауза и продолжение анимации.
- Сброс настроек.
- Адаптивный интерфейс для мобильных устройств и компьютеров.

## Запуск

1. Скачайте или склонируйте репозиторий.
2. Откройте файл `index.html` в браузере.

Либо запустите локальный сервер:

```bash
python -m http.server 8000
```

Затем откройте в браузере:

```text
http://localhost:8000
```

## Структура проекта

```text
.
├── index.html
├── style.css
├── app.js
├── README.md
└── .gitignore
```

## Загрузка в GitHub

```bash
git init -b main
git add .
git commit -m "Добавлен PlanetMT — планетарная модель Солнечной системы"
git remote add origin https://github.com/ВАШ_ЛОГИН/planetmt.git
git push -u origin main
```

Замените `ВАШ_ЛОГИН` на имя вашего аккаунта GitHub.

## Публикация через GitHub Pages

1. Откройте **Settings → Pages** в репозитории.
2. В разделе **Build and deployment** выберите **Deploy from a branch**.
3. Выберите ветку `main` и папку `/ (root)`.
4. Нажмите **Save**.
5. Приложение будет доступно по адресу:

```text
https://ВАШ_ЛОГИН.github.io/planetmt/
```
