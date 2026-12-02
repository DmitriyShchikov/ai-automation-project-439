# Автоматизация разбора файлов


[![hexlet-check](https://github.com/DmitriyShchikov/ai-automation-project-439/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/DmitriyShchikov/ai-automation-project-439/actions)

Напишите консольную программу на JavaScript, которая разбирает папку с документами
компании: определяет тип каждого файла, находит дубликаты, отделяет полезные документы
от посторонних и собирает реестр. Отдельная команда сводит выгрузки контактов из разных
источников в одну таблицу — приводит колонки к единому виду, нормализует телефоны
и email, убирает повторы.

Учебный проект Хекслета: https://ru.hexlet.io/programs/ai-automation


## Стек

- JavaScript

## Установка

Потребуются Git (для скачивания проекта) и Node.js версии 26 или новее (для запуска JavaScript). Проверить версию можно командой `node --version`.

```sh
git clone https://github.com/DmitriyShchikov/ai-automation-project-439.git
cd ai-automation-project-439
npm ci
npm link
```

`npm ci` устанавливает версии библиотек, записанные в проекте. `npm link` делает команду `file-automation` доступной в терминале. Если установлен GNU Make, команды `make install` и `make lint` устанавливают зависимости и проверяют код.

## Использование

Для примера скачайте [учебные файлы компании](https://github.com/hexlet-components/data-company-files) рядом с папкой проекта. Следующие команды выполняются из папки `ai-automation-project-439`.

```sh
git clone --depth 1 https://github.com/hexlet-components/data-company-files.git ../data-company-files
file-automation files ../data-company-files/company-files --out ./out/files
file-automation contacts ../data-company-files/company-files --out ./out/contacts
```

Первая команда запишет `out/files/registry.csv`. Это таблица всех документов, в том числе из подпапок. У дубликата указан путь к основной копии. В учебной папке 40 файлов, среди них 5 дубликатов в 3 группах.

Вторая команда запишет `out/contacts/contacts.csv`. Каждая строка содержит имя, телефон, почту и источники. Записи объединяются по телефону, а при его отсутствии — по почте. Из 155 записей в пяти выгрузках получается 117 контактов.

Обе команды сохраняют рядом с таблицей `report.txt` для чтения и `report.json` для обработки другой программой. В примере папки результата разные, поэтому сохраняются оба отчёта. Если `--out` пропустить, используется `./out`, и отчёт обновляется при каждом запуске. Для своих данных укажите путь к исходной папке вместо `../data-company-files/company-files`.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
