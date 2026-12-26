# Armory reference audit — 21 November 2026

## 26 декабря 2026 года — подпись Aigentika и обновление текстов

Chrome DevTools, DPR 1, маршрут `/` на [Armory](https://armory.framer.ai/) и [локальной Aigentika](http://127.0.0.1:4173/). Снимки в `evidence/2026-12-26/hero-brand/`. При (0, 0) и закрытом меню файлы `armory-W.png` и `home-W.png` соответствуют ширине W. На 1280 × 679 у Armory название рядом со знаком набрано кеглем 25 px, ширина текста 102 px. Локально сохранили знак 46 × 46 px, добавили подпись Inter Tight 20 px через 12 px. Лента с 15 компаниями и русские названия направлений заданы владельцем.

| Окно | Позиция знака Aigentika | Кегль направлений | Прокрутка Y для intro-W.png | Размер текста второго блока Aigentika, px |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 40, 30 | 34 | 1048 | 660 × 357 |
| 1280 × 679 | 40, 30 | 34 | 858 | 580 × 357 |
| 1024 × 768 | 40, 30 | 27 | 1071 | 688 × 210 |
| 390 × 844 | 30, 29 | 22 | 976 | 310 × 297 |

У `armory-intro-1280.png` Y=1010, у `armory-intro-1024.png` и `armory-intro-390.png` те же смещения, что в таблице. На планшете и телефоне закреплённая шапка проходит поверх иконок при прокрутке на обоих сайтах. Везде X=0. Дополнительные локальные снимки при (0, 0) включают `home-320.png` (320 × 640), `before-1280.png` до правок и открытое меню `menu-1280.png`, `menu-390.png`.

## 26 декабря 2026 года — компоновка первого экрана и лента компаний

Снимки Chrome DevTools при прокрутке (0, 0), DPR 1 и закрытом меню сохранены в `evidence/2026-12-26/hero/`. Для [Armory](https://armory.framer.ai/) имена имеют вид `ref-W.png`, для [локальной главной](http://127.0.0.1:4173/) — `before-W.png` и `final-W.png`. W означает ширину окна. Время видеокадров между снимками не синхронизировано.

У Armory на 1440 × 900 и 1280 × 679 верх ленты расположен на y=307,2. На 1024 × 768 и 390 × 844 измерены y=804 и y=719,2. По просьбе владельца у Aigentika на десктопе лента занимает центральные 50% ширины на высоте шапки, услуги находятся внизу справа. Нижняя и боковые границы содержимого сохраняют отступ 40 px. На узком десктопе кнопка под описанием, выше 1280 px рядом с описанием. Размер кнопки 200 × 40 px.

| Окно | Координаты кнопки x, y | Лента x, y, ширина | Кегль заголовка |
| --- | --- | --- | --- |
| 1440 × 900 | 576, 820 | 360, 24, 720 | 100px |
| 1024 × 768 | 40, 420.4 | 40, 804, 472 | 80px |
| 390 × 844 | 40, 410.6 | 40, 719.2, 310 | 46.995px |
| 1280 × 679 | 40, 599 | 320, 24, 640 | 92.4px |
| 2541 × 1301 | 576, 1221 | 635.3, 24, 1270.5 | 100px |
| 1200 × 675 | 40, 595 | 300, 24, 600 | 86px |
| 1281 × 679 | 576, 599 | 320.3, 24, 640.5 | 92.48px |
| 1366 × 768 | 576, 688 | 341.5, 24, 683 | 99.28px |

Для случайной выборки использованы компании из первой сотни [медиарейтинга СКАН-Интерфакс за 2025 год](https://scan-interfax.ru/ratings/mediareiting-top-400-rossiiskih-kompanii-2025/). Из перемешанного списка исключены прежние пять компаний и знаки, которые нельзя было получить или разборчиво показать в монохроме. Подборка не подтверждает клиентские или партнёрские отношения. Исходные файлы сохранены локально в `public/assets/companies/`.

| Место | Компания | Файл Wikimedia |
| --- | --- | --- |
| 52 | Совкомбанк | [sovcombank.svg](https://upload.wikimedia.org/wikipedia/commons/0/07/New_Sovcombank_logo_%28updated_version%29.svg) |
| 63 | Северсталь | [severstal.png](https://upload.wikimedia.org/wikipedia/commons/c/cc/Severstal_Logo_CYR_Blue_RGB.png) |
| 72 | СИБУР | [sibur.svg](https://upload.wikimedia.org/wikipedia/commons/6/68/Sibur_Holding_Logo.svg) |
| 26 | Wildberries | [wildberries.svg](https://upload.wikimedia.org/wikipedia/commons/4/41/Wildberries_2023_Pink.svg) |
| 93 | Мечел | [mechel.svg](https://upload.wikimedia.org/wikipedia/commons/c/c7/Mechel.svg) |
| 80 | АЛРОСА | [alrosa.svg](https://upload.wikimedia.org/wikipedia/commons/4/40/Alrosa_logo.svg) |
| 59 | Магнит | [magnit.svg](https://upload.wikimedia.org/wikipedia/commons/8/88/Magnit_logo.svg) |
| 5 | Росатом | [rosatom.svg](https://upload.wikimedia.org/wikipedia/ru/8/80/%D0%A0%D0%BE%D1%81%D0%B0%D1%82%D0%BE%D0%BC.svg) |
| 87 | Уралсиб | [uralsib.png](https://upload.wikimedia.org/wikipedia/ru/4/47/%D0%91%D0%B0%D0%BD%D0%BA_%D0%A3%D1%80%D0%B0%D0%BB%D1%81%D0%B8%D0%B1_%D0%BB%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF.png) |
| 88 | Okko | [okko.svg](https://upload.wikimedia.org/wikipedia/commons/1/1f/Okko_Logo.svg) |
| 79 | Лаборатория Касперского | [kaspersky.svg](https://upload.wikimedia.org/wikipedia/commons/2/25/Kaspersky_logo.svg) |
| 84 | НОВАТЭК | [novatek.svg](https://upload.wikimedia.org/wikipedia/ru/f/f9/Novatek-logo-rus.svg) |
| 33 | Ozon | [ozon.svg](https://upload.wikimedia.org/wikipedia/ru/e/ec/OZON_2019.svg) |
| 55 | РусГидро | [rushydro.png](https://upload.wikimedia.org/wikipedia/ru/a/ac/%D0%A0%D1%83%D1%81%D0%93%D0%B8%D0%B4%D1%80%D0%BE.png) |
| 13 | Авито | [avito.svg](https://upload.wikimedia.org/wikipedia/commons/a/a1/Avito_logo.svg) |

## 16 декабря 2026 года — изображение в форме

Chrome DevTools, [Armory](https://armory.framer.ai/contact) и [Aigentika](http://127.0.0.1:4173/contact), /contact, пустая форма, меню закрыто. При 1440 × 900 и прокрутке (0, 0) область графики 718 × 889,7 px, при 1024 × 768 и (0, 810) — 1022 × 598 px, при 390 × 844 и (0, 1050) — 388 × 698 px. Области совпадают с внутренними размерами карты референса. В Aigentika фотографию заменил PNG из вложения пользователя, 1087 × 1447, object-fit contain. Файлы `evidence/2026-12-16/site-update/contact-art-{ref,local}-{1440,1024,390}.png`.

## 16 декабря 2026 года — оптическое выравнивание логотипов

[Оригинал](https://armory.framer.ai/) и [локальная главная](http://127.0.0.1:4173/), маршрут /, меню закрыто, Chrome DevTools, DPR 1. При 1440 × 900 и 390 × 844 scroll (0, 0), при 1024 × 768 scroll (0, 136). В обеих лентах ячейка 169 × 51 px с шагом 179 px. Верх ленты от начала документа на этих ширинах в порядке 1440 / 1024 / 390 у Armory 307 / 804 / 583 px, локально 307 / 804 / 719 px. В этой правке расположение ленты не менялось.

В `evidence/2026-12-16/site-update/` сохранены `companies-ref-W.png` и `companies-local-W.png`. Локальная лента снята в начале цикла и дополнительно на 14,32 и 21,48 с (суффиксы `-14320` и `-21480`), затем анимация возобновлена. `company-logos-strip.png` — контрольный ряд из пяти ячеек на однотонном фоне для сравнения масштаба, без ограничения ширины ленты.

## 16 декабря 2026 года — главная и форма «Запросить демо»

Chrome DevTools, DPR 1. Оригинал [Armory](https://armory.framer.ai/) и [форма](https://armory.framer.ai/contact), локальные адреса [Aigentika](http://127.0.0.1:4173/) и [форма](http://127.0.0.1:4173/contact). Локальный каталог `evidence/2026-12-16/site-update/` содержит PNG и `measurements.json` с координатами, временем замеров UTC и вычисленными стилями. В именах ниже W означает ширину в CSS-пикселях. По горизонтали прокрутка нулевая.

### /contact

Пустая форма. Кадры при y=0 имеют имена `ref-contact-W.png`, `before-contact-W.png` и `final-contact-W.png`. Суффикс `-form.png` соответствует дополнительной прокрутке из таблицы.

| Экран | y для формы | Форма Armory и Aigentika после правок, x / y / ширина / высота | Кнопка x / y | Блок карты или фото x / y / ширина / высота у Aigentika |
| --- | ---: | --- | --- | --- |
| 1440 × 900 | 339 | 0 / 458,7 / 720 / 433 | 360 / 851,7 | 720 / 0 / 720 / 891,7 |
| 1024 × 768 | 308 | 0 / 428,1 / 1024 / 428,5 | 512 / 816,6 | 0 / 896,6 / 1024 / 600 |
| 390 × 844 | 264 | 0 / 383,8 / 390 / 707,5 | 40 / 1051,3 | 0 / 1131,3 / 390 / 700 |

У Armory отступ сверху 170 px, размер и интерлиньяж заголовка 67/73,7, 54/59,4 и 43/47,3 px. Отступ до текста по левому краю 40 px. Первая строка полей начинается через 40 px после начала формы. Высота поля 50 px, сообщения 160 px, кнопки 40 px при ширине 170 px. На телефоне поля идут в один столбец. Обязательны имя, почта, город и бюджет. Сообщение необязательно. Фокус на имени при y=264 виден в `ref-focus-390.png` и `local-focus-390.png`. Кнопка приглушена до заполнения. Оригинальную форму не отправляли.

### /

| Экран | y вступления локально | y видео Armory / локально | y подвала локально |
| --- | ---: | ---: | ---: |
| 1440 × 900 | 949 | 2965 / 2914 | 14296,5 |
| 1024 × 768 | 987 | 3609 / 3609 | 16905,5 |
| 390 × 844 | 883 | 4735 / 4702 | 24277,5 |

При y=0 сняты `ref-home-W.png`, `local-home-W-settled.png`, открытое меню `ref-home-W-menu.png` и `local-home-W-menu.png`. В Armory наклон полос на десктопе ±30°, по просьбе владельца у Aigentika ±45°, центр на высоте 45 px. Длительность цикла ленты 35,8 с. Для `ticker-0.png`, `ticker-14320.png` и `ticker-21480.png` при ширине 1440 px зафиксировано время анимации в мс, затем воспроизведение возобновлено.

Локальные кадры `local-home-W-intro.png`, `local-home-W-video.png` и `local-home-W-footer.png` соответствуют таблице. Эталонные кадры видео `ref-video-1440.png`, `ref-video-1024.png`, `ref-video-stable-390.png`. Видеослой 748 px в секции 750 px, object-fit cover. У оригинала есть переход к просмотру, у Aigentika по запросу оставлен только фон с логотипом. Привязка кадров к началу секции, без синхронизации воспроизведения.

Для ленты локально сохранены SVG [Сбера](https://upload.wikimedia.org/wikipedia/commons/9/9b/Sberbank_Logo_2020.svg), [X5](https://www.x5.ru/icons/header/logo.svg), [Яндекса](https://upload.wikimedia.org/wikipedia/commons/f/f1/Yandex_logo_2021_Russian.svg), [РЖД](https://upload.wikimedia.org/wikipedia/commons/b/b8/RZD.svg) и [Газпрома](https://upload.wikimedia.org/wikipedia/ru/2/2d/Gazprom-Logo-rus.svg).

## Главная страница и русские подписи кнопок, 16 декабря 2026 года

Через Chrome DevTools сопоставлены [Armory](https://armory.framer.ai/) и [Aigentika](http://127.0.0.1:4173/), маршрут `/`. Меню закрыто, FAQ в категории «Обзор» с раскрытым первым ответом. DPR 1, scrollX 0, обычное движение, если не указано иное. Время в JSON указано в UTC. Видеокадры и фазы автоматических демонстраций не синхронизированы.

[Контрольные пары](../evidence/2026-12-16/) имеют префиксы `armory-` и `aigentika-`. Далее указано имя без префикса, ширины и расширения, например `aigentika-contact-390.png`. В таблице приведён scrollY обеих страниц в CSS px. Ссылки над колонками ведут к координатам, стилям и замерам текста. Для Features в Armory родитель содержит также интеграции, поэтому сопоставлены границы вкладок и начало отзывов.

| Кадр | [1792 × 964](../evidence/2026-12-16/1792.json) | [1440 × 900](../evidence/2026-12-16/1440.json) | [1024 × 768](../evidence/2026-12-16/1024.json) | [390 × 844](../evidence/2026-12-16/390.json) |
|---|---:|---:|---:|---:|
| final-hero | 0 | 0 | 0 | 0 |
| services | 1572 | 1610 | 1458 | 1515 |
| report | 2138 | 2139 | 2844 | 3781 |
| verified-projects | 4379 | 4380 | 5050 | 7418 |
| board | 5315 | 5287 | 5811 | 8257 |
| performance | 6404 | 6402 | 7159 | 10222 |
| demo | 7266 | 7292 | 8084 | — |
| final-approach | 7968 | 7966 | 9215 | 12970 |
| features | 9188 | 9237 | 10387 | 14460 |
| final-integrations | 10148 | 10197 | 11347 | 16000 |
| verified-articles | 12827 | 12904 | 15138 | 21840 |
| contact | 13289 | 13408 | 15679 | 22411 |
| subscribe | 14113 | 14221 | 16705 | 23652 |

**Что показали измерения**

- На предварительных снимках 15 декабря `evidence/2026-12-15/polish/local-projects-pre-{ширина}.png` при тех же смещениях текст «Больше проектов» занимал 116,61 px при доступных 112 px. После замены на «Все проекты» измерено 84,27 px, запас по краям 13,86 и 13,87 px. У Armory «More Projects» занимает 87,77 px. Сама кнопка в обеих версиях 170 × 40 px. Текст Armory — Inter Display 400, Aigentika — Inter Tight 340. Размер 14 px, высота строки 19,6 px, трекинг 0,28 px.
- `verified-faq-390` фиксирует дефект **до** последней правки. При scrollY 22411 кнопка «Связаться» начиналась на y 286,94, текст на y 264,24. Правило для абзаца FAQ назначало вложенной подписи min-height 71,39 px и отступ 20 px. При 1440 аналогичная высота была 47,59 px. После ограничения правила прямым дочерним абзацем на телефоне текст начинается на y 298,13, у Armory на y 298,38. Итоговые снимки FAQ имеют имя `contact`.
- Услуги при 1792 px имеют область иллюстрации 448 × 462,9 px и высоту ряда 623,8 px. На 1440 px размер иллюстрации 360 × 372 px. Описание начинается на одной высоте, количество строк зависит от языка. При 1440 в секциях производительности и возможностей абзацы выходили за нижнюю границу на 10 px. Теперь высота заголовков 120 px, зазор под описаниями 50 px. Ширина полей заголовков 560 и 460 px против 430 px в оригинале. В мобильной версии заголовок «Для автономной работы» занимает две строки по 38 px.
- В проектах, статьях и FAQ фон под текстурой был `#f1f1f0` вместо `#fff`. На четырёх ширинах подтверждён белый фон после исправления. Для недостающих слоёв использован локальный оригинал `6mcf62RlDfRfU61Yg5vb2pefpi4.png`, повтор 93,5 px, opacity 0,13, без перехвата указателя. Пары `final-projects` и `verified-projects` показывают состояние до и после коррекции цвета при одинаковом scrollY.
- В файлах измерений `axes` содержит финальные размеры текста и зазоры до всех обрезающих контейнеров в порядке слева, справа, сверху, снизу. `hover` содержит предварительные замеры по ширине на 1792 × 964, `focus` и `reduced` — локальные проверки при 1792 и 390. Кадр `final-projects-hover-1792` снят при scrollY 4379. Измерения `contact` заменяют ранние данные по подписи в FAQ. После правки проверено наведение на «Связаться» при scrollY 13607, пара `contact-hover-1792`.

## Ширина текста под hero, 15 декабря 2026 года

[Armory](https://armory.framer.ai/) и [Aigentika](http://127.0.0.1:4173/), маршрут `/`, начало блока с иконками провайдеров, закрытое меню, scrollX 0, DPR 1, обычный режим движения. [Координаты, строки, время и вычисленные стили](../evidence/2026-12-15/intro-width.json).

| Окно | Y | Ширина до | Armory | Ширина после | Строки Armory / Aigentika | Снимки |
|---|---:|---:|---:|---:|---:|---|
| 1792 × 964 | 964 | 660 | 836 | 836 | 5 / 5 | [Armory](../evidence/2026-12-15/ref-intro-width-1792.png) · [До](../evidence/2026-12-15/local-intro-width-initial-1792.png) · [После](../evidence/2026-12-15/local-intro-width-wrap-1792.png) |
| 1440 × 900 | 900 | 660 | 660 | 660 | 7 / 7 | [Armory](../evidence/2026-12-15/ref-intro-width-1440.png) · [До](../evidence/2026-12-15/local-intro-width-initial-1440.png) · [После](../evidence/2026-12-15/local-intro-width-wrap-1440.png) |
| 1024 × 768 | 915 | 688 | 688 | 688 | 5 / 5 | [Armory](../evidence/2026-12-15/ref-intro-width-1024.png) · [До](../evidence/2026-12-15/local-intro-width-initial-1024.png) · [После](../evidence/2026-12-15/local-intro-width-wrap-1024.png) |
| 390 × 844 | 830 | 310 | 310 | 310 | 9 / 9 | [Armory](../evidence/2026-12-15/ref-intro-width-390.png) · [До](../evidence/2026-12-15/local-intro-width-initial-390.png) · [После](../evidence/2026-12-15/local-intro-width-wrap-390.png) |

В оригинале ширина колонки от 1200 px составляет 50% окна с отступами 30 px с каждой стороны. От 810 до 1199 px ширина 75%, ниже 810 px 100%, с отступами 40 px. Нижний абзац ограничен 700 px, зазор 30 px на компьютере и 20 px на двух младших диапазонах. Убраны жёсткая ширина и абсолютное положение обоих абзацев. На 1792 ширина основного текста выросла на 176 px, высота уменьшилась на 102 px, нижний абзац поднялся с Y 1625 до 1523. При Y 833 и 1100 на локальном экране 1792 × 964 полностью подсвечено 84 и 152 символа соответственно.

## Замена знака Aigentika, 15 декабря 2026 года

На [локальной странице](http://127.0.0.1:4173/) и [референсе](https://armory.framer.ai/) проверен маршрут `/`, прокрутка (0, 0), меню закрыто, DPR 1. Новый файл `/assets/logo_bold.svg` совпадает с пользовательским SVG по SHA-256. В шапке Aigentika исходный размер SVG 48 × 48, CSS 46 × 46, filter none. На 1440 и 1024 начало изображения (40, 30), на 390 (30, 29). Знак заменён также в подвале, значке вкладки и фоне видеопревью. В Chrome для видеопревью при Y 2889.5, 3600 и 4688 проверен background-image, размер контейнера 116 × 147. Файлы ниже записаны отдельно от предыдущих 97 пар.

- 1440 × 900 — [Aigentika](../evidence/2026-12-15/local-logo-bold-1440.png) и [Armory](../evidence/2026-12-15/ref-logo-bold-1440.png)
- 1024 × 768 — [Aigentika](../evidence/2026-12-15/local-logo-bold-1024.png) и [Armory](../evidence/2026-12-15/ref-logo-bold-1024.png)
- 390 × 844 — [Aigentika](../evidence/2026-12-15/local-logo-bold-390.png) и [Armory](../evidence/2026-12-15/ref-logo-bold-390.png)

## Главная страница, 15 декабря 2026 года

Проверка через chrome-devtools в Chrome, масштаб 1, DPR 1. Вкладки [Armory](https://armory.framer.ai/) и [Aigentika](http://127.0.0.1:4173/) открыты на `/`. Использованы 1440 × 900, 1024 × 768 и 390 × 844 CSS px, для 390 включены мобильный режим и касания. Ноябрьские записи оставлены для истории. Во время текущей проверки внутренние страницы вручную не открывались.

[Журнал замеров](../evidence/2026-12-15/measurements.json) и [повторная проверка](../evidence/2026-12-15/follow-up.json) содержат данные обеих вкладок в порядке оригинал, локальная версия. Поле time задаёт UTC перед снимком. Поле elapsedMs отражает время от команды прокрутки или выбора, включая задержки CDP. Фаза видео этим способом не фиксируется. Координата Y в boxes указана от верха документа. После X, Y, ширины и высоты идут opacity, фон, размер шрифта, высота строки, вес, семейство и состояние Framer. Для меню в items записаны класс, имя, tabindex, X, Y, ширина, высота, кегль и высота строки. Для CTA до изменений в ctaBefore сохранены прямоугольники кнопки и её контейнера.

### Поведение и измерения

- В карточках услуг фон использует ZBjMKifwERON4yDsaXhgpfJndN8.png с повтором от левого верхнего угла, background-size 41.5px auto и opacity 0.1. Область первых точек начинается при X 36 и Y 1691.4, 1539.4 и 1596 соответственно. Размеры по ширинам составляют 288 × 304, 440 × 461.1 и 318 × 335. SVG появляются при пересечении половины видимой области элемента. Приблизительно через 600 мс у измеренного контура stroke-dashoffset составлял 372.46 против 364.41. Через 2100 мс оба равны нулю. Масштаб иллюстраций по ширинам равен 1, 1.2 и 1.4.
- В «Логике в масштабе» режимы действительно различаются. При наблюдении оригинала граф виден на 1-й и 5300-й мс, Canvas чата на 11307-й и 14301-й мс, граф снова на 18400-й мс. В опубликованном компоненте длительности четырёх состояний составляют 5, 6, 3 и 4 секунды. Выбор чата открывает третье состояние, выбор агента возвращает первое. Размер сцены от X 40 равен 1360 × 510, 1100 × 486 и 1140 × 486. На телефоне сохранена горизонтальная прокрутка внутри схемы. Сторона холста чата равна 234, 210 и 210 px.
- В «Оптимизировано для производительности» перенесены сцены систем, доступности, токенов и роста. На телефоне график роста скрыт. На 1440 ширина первых двух графиков 374.7 px, высоты 288 и 284.5 px. В паре metrics-1440 верхние координаты оригинала 6954 и 6955.7, локально 6953.2 и 6955. Подпись доступности на телефоне сокращена после обнаружения смещения 12.4 px, повторный кадр sla-final-390.
- В Features четыре состояния с автоматическим переключением через 7 с. Высота 580 px на компьютере и планшете, 1160 px на телефоне. В третьем состоянии на 1440 Canvas занимает 720 × 510. В парах tab1–tab4 на 1440 состояния выбраны вручную.
- В меню на двух старших ширинах панели опускаются за 500 и 600 мс со сдвигом старта на 100 мс. На телефоне левой вводной панели нет. Начало первой ссылки в раскрытом меню по ширинам составляет (895, 136.6), (583, 103.6) и (40, 139.9). На локальной странице Escape возвращает aria-expanded в false.
- В FAQ смена категории показывает отдельные шесть вопросов. Локально проверены «Обзор», «Защита», «Протоколы» и «Лицензии». При открытии второго вопроса первый закрывается. При 1440 первая открытая строка оригинала имеет высоту 161 px, в переводе 140 px.
- Лента логотипов движется влево со скоростью 25 px/с и промежутком 10 px. На 1440 её окно в оригинале 360 × 51 при (720, 307.2), на 1024 и 390 ширина 472 и 310. До правки на 1440 локальная ширина была 691.2. После прокрутки за пределы экрана локальная анимация имеет animation-play-state paused.
- В отзывах у оригинала 4 карточки высотой 470 px. На 1440 первая начинается при Y 11743.8, на 1024 при Y 12848.3. На 390 порядок обтекания меняется. Первая строка сетки начинается при Y 17740.0. В первом сравнении перевод укорачивал вводную часть на одну строку 27.2 px.
- До переноса карточек на 390 «Больше проектов» начиналась при (180, 7991.8) против (40, 7789.7), кнопка статей имела ширину 114.7 вместо 170. В оригинале мобильная карточка проекта занимает 390 × 605, обложка 388 × 398. У статьи высота 665.8 и обложка 310 × 397. На компьютере высота проекта 190 px, на планшете 191 px. Обложка основной статьи на 1440 имеет размер 640 × 397, двух боковых 280 × 159.

### Результаты повторной съёмки

- Кнопка проектов совпала во всех трёх координатах начала по ширинам, размер 170 × 40. После переноса отзывов переход прямо к середине пустого контейнера пропускал момент появления. После резервирования высоты повторён переход с перезагрузкой. В парах reviews-final начало сетки отличается на −0.7, −0.2 и +0.1 px.
- На 1024 обнаружены лишние 7 px в контейнере кнопки статей. Контейнер оригинала имеет высоту 160.8 px и padding 40 px. Подпись Geist Mono 13/20.8, вес 300, gap 20 px. В articles-final верх кнопки по ширинам составляет 13300.1, 15476.4 и 22211.7 в оригинале против 13299.3, 15476.1 и 22211.2 локально. При наведении на первую статью обе обложки шириной 640 px имеют grayscale(0), у Cigna фильтр изображения none, логотип invert(0).
- На 1440 заголовок 100/100, tracking −3 px занимает три строки по-русски и две на английском. Локальный заголовок начинается на 100 px выше. На 1024 кегль и интерлиньяж 80/80, а кнопки при 1440 и 1024 совпадают по Y с точностью 0.1 px. На телефоне кегль 47 вместо 54, три строки вместо двух, кнопка на 33 px ниже. Текст задан пользователем.
- Для графа использовать workflow, для чата chat-final на компьютере и dialog на двух других ширинах. В dialog-1440 во время измерения локальный автоматический цикл перешёл на четвёртую фазу. В performance-1024 и performance-390 отдельные графики за границей экрана ещё не смонтированы. Для них использовать growth-final-1024, sla-final-390 и tokens-390.

### Проверка клавиатуры и мыши на локальной странице

15 декабря 2026 года, http://127.0.0.1:4173/, маршрут `/`, 1440 × 900, DPR 1, прокрутка (0, 5310), reduced motion. ArrowDown, ArrowUp, End и Home по очереди выбрали состояния 3, 1, 3 и 1. При клике на [ИИ-чат](../evidence/2026-12-15/local-click-chat-reduce-1440.png) появился Canvas 234 × 234. При клике на [ИИ-агент](../evidence/2026-12-15/local-click-agent-reduce-1440.png) вернулся граф. При переходе на (0, 0) сцена была размонтирована, в DOM не осталось Canvas, воспроизводимых видео 0. [Последовательность событий и фокус](../evidence/2026-12-15/keyboard.json).

### Индекс пар на маршруте /

Для всех строк дата 15 декабря 2026 года, scrollX документа 0, режим обычного движения. Временные отметки и размеры элементов находятся в журналах выше. Наличие пары подтверждает сохранение файлов. Различия динамических фаз учитываются отдельно.

| Состояние | Размер | Прокрутка Y | Внутри схемы X | Снимки |
|---|---|---:|---:|---|
| intro | 1440 × 900 | 900 | 0 | [Armory](../evidence/2026-12-15/ref-intro-1440.png) · [Aigentika](../evidence/2026-12-15/local-intro-1440.png) |
| draw | 1440 × 900 | 1470 | 0 | [Armory](../evidence/2026-12-15/ref-draw-1440.png) · [Aigentika](../evidence/2026-12-15/local-draw-1440.png) |
| services | 1440 × 900 | 1470 | 0 | [Armory](../evidence/2026-12-15/ref-services-1440.png) · [Aigentika](../evidence/2026-12-15/local-services-1440.png) |
| stats | 1440 × 900 | 2410 | 0 | [Armory](../evidence/2026-12-15/ref-stats-1440.png) · [Aigentika](../evidence/2026-12-15/local-stats-1440.png) |
| video | 1440 × 900 | 2860 | 0 | [Armory](../evidence/2026-12-15/ref-video-1440.png) · [Aigentika](../evidence/2026-12-15/local-video-1440.png) |
| chat · разные фазы | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-chat-1440.png) · [Aigentika](../evidence/2026-12-15/local-chat-1440.png) |
| agent | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-agent-1440.png) · [Aigentika](../evidence/2026-12-15/local-agent-1440.png) |
| metrics | 1440 × 900 | 6620 | 0 | [Armory](../evidence/2026-12-15/ref-metrics-1440.png) · [Aigentika](../evidence/2026-12-15/local-metrics-1440.png) |
| growth | 1440 × 900 | 7180 | 0 | [Armory](../evidence/2026-12-15/ref-growth-1440.png) · [Aigentika](../evidence/2026-12-15/local-growth-1440.png) |
| approach | 1440 × 900 | 8190 | 0 | [Armory](../evidence/2026-12-15/ref-approach-1440.png) · [Aigentika](../evidence/2026-12-15/local-approach-1440.png) |
| tab2 | 1440 × 900 | 9370 | 0 | [Armory](../evidence/2026-12-15/ref-tab2-1440.png) · [Aigentika](../evidence/2026-12-15/local-tab2-1440.png) |
| tab3 | 1440 × 900 | 9370 | 0 | [Armory](../evidence/2026-12-15/ref-tab3-1440.png) · [Aigentika](../evidence/2026-12-15/local-tab3-1440.png) |
| tab4 | 1440 × 900 | 9370 | 0 | [Armory](../evidence/2026-12-15/ref-tab4-1440.png) · [Aigentika](../evidence/2026-12-15/local-tab4-1440.png) |
| tab1 | 1440 × 900 | 9370 | 0 | [Armory](../evidence/2026-12-15/ref-tab1-1440.png) · [Aigentika](../evidence/2026-12-15/local-tab1-1440.png) |
| logos | 1440 × 900 | 10550 | 0 | [Armory](../evidence/2026-12-15/ref-logos-1440.png) · [Aigentika](../evidence/2026-12-15/local-logos-1440.png) |
| agent-reset | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-agent-reset-1440.png) · [Aigentika](../evidence/2026-12-15/local-agent-reset-1440.png) |
| chat-sync | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-chat-sync-1440.png) · [Aigentika](../evidence/2026-12-15/local-chat-sync-1440.png) |
| services | 1024 × 768 | 1450 | 0 | [Armory](../evidence/2026-12-15/ref-services-1024.png) · [Aigentika](../evidence/2026-12-15/local-services-1024.png) |
| icons2 | 1024 × 768 | 2150 | 0 | [Armory](../evidence/2026-12-15/ref-icons2-1024.png) · [Aigentika](../evidence/2026-12-15/local-icons2-1024.png) |
| stats | 1024 × 768 | 3120 | 0 | [Armory](../evidence/2026-12-15/ref-stats-1024.png) · [Aigentika](../evidence/2026-12-15/local-stats-1024.png) |
| agent | 1024 × 768 | 5900 | 0 | [Armory](../evidence/2026-12-15/ref-agent-1024.png) · [Aigentika](../evidence/2026-12-15/local-agent-1024.png) |
| chat | 1024 × 768 | 5900 | 0 | [Armory](../evidence/2026-12-15/ref-chat-1024.png) · [Aigentika](../evidence/2026-12-15/local-chat-1024.png) |
| metrics | 1024 × 768 | 7360 | 0 | [Armory](../evidence/2026-12-15/ref-metrics-1024.png) · [Aigentika](../evidence/2026-12-15/local-metrics-1024.png) |
| growth | 1024 × 768 | 7930 | 0 | [Armory](../evidence/2026-12-15/ref-growth-1024.png) · [Aigentika](../evidence/2026-12-15/local-growth-1024.png) |
| tab2 | 1024 × 768 | 10650 | 0 | [Armory](../evidence/2026-12-15/ref-tab2-1024.png) · [Aigentika](../evidence/2026-12-15/local-tab2-1024.png) |
| icons1 | 390 × 844 | 1490 | 0 | [Armory](../evidence/2026-12-15/ref-icons1-390.png) · [Aigentika](../evidence/2026-12-15/local-icons1-390.png) |
| icons2 | 390 × 844 | 2090 | 0 | [Armory](../evidence/2026-12-15/ref-icons2-390.png) · [Aigentika](../evidence/2026-12-15/local-icons2-390.png) |
| icons3 | 390 × 844 | 2660 | 0 | [Armory](../evidence/2026-12-15/ref-icons3-390.png) · [Aigentika](../evidence/2026-12-15/local-icons3-390.png) |
| icons4 | 390 × 844 | 3240 | 0 | [Armory](../evidence/2026-12-15/ref-icons4-390.png) · [Aigentika](../evidence/2026-12-15/local-icons4-390.png) |
| stats | 390 × 844 | 4150 | 0 | [Armory](../evidence/2026-12-15/ref-stats-390.png) · [Aigentika](../evidence/2026-12-15/local-stats-390.png) |
| agent | 390 × 844 | 8280 | 0 | [Armory](../evidence/2026-12-15/ref-agent-390.png) · [Aigentika](../evidence/2026-12-15/local-agent-390.png) |
| chat | 390 × 844 | 8280 | 620 | [Armory](../evidence/2026-12-15/ref-chat-390.png) · [Aigentika](../evidence/2026-12-15/local-chat-390.png) |
| metrics | 390 × 844 | 10530 | 0 | [Armory](../evidence/2026-12-15/ref-metrics-390.png) · [Aigentika](../evidence/2026-12-15/local-metrics-390.png) |
| sla | 390 × 844 | 11000 | 0 | [Armory](../evidence/2026-12-15/ref-sla-390.png) · [Aigentika](../evidence/2026-12-15/local-sla-390.png) |
| tokens | 390 × 844 | 11480 | 0 | [Armory](../evidence/2026-12-15/ref-tokens-390.png) · [Aigentika](../evidence/2026-12-15/local-tokens-390.png) |
| tab2 | 390 × 844 | 14700 | 0 | [Armory](../evidence/2026-12-15/ref-tab2-390.png) · [Aigentika](../evidence/2026-12-15/local-tab2-390.png) |
| sla-final | 390 × 844 | 11000 | 0 | [Armory](../evidence/2026-12-15/ref-sla-final-390.png) · [Aigentika](../evidence/2026-12-15/local-sla-final-390.png) |
| faq | 390 × 844 | 22700 | 0 | [Armory](../evidence/2026-12-15/ref-faq-390.png) · [Aigentika](../evidence/2026-12-15/local-faq-390.png) |
| tab4 | 390 × 844 | 14700 | 0 | [Armory](../evidence/2026-12-15/ref-tab4-390.png) · [Aigentika](../evidence/2026-12-15/local-tab4-390.png) |
| faq | 1024 × 768 | 15930 | 0 | [Armory](../evidence/2026-12-15/ref-faq-1024.png) · [Aigentika](../evidence/2026-12-15/local-faq-1024.png) |
| growth-final | 1024 × 768 | 7930 | 0 | [Armory](../evidence/2026-12-15/ref-growth-final-1024.png) · [Aigentika](../evidence/2026-12-15/local-growth-final-1024.png) |
| hero | 1440 × 900 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-hero-1440.png) · [Aigentika](../evidence/2026-12-15/local-hero-1440.png) |
| faq | 1440 × 900 | 13380 | 0 | [Armory](../evidence/2026-12-15/ref-faq-1440.png) · [Aigentika](../evidence/2026-12-15/local-faq-1440.png) |
| growth-final | 1440 × 900 | 7180 | 0 | [Armory](../evidence/2026-12-15/ref-growth-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-growth-final-1440.png) |
| metrics-final · разные фазы | 1440 × 900 | 6620 | 0 | [Armory](../evidence/2026-12-15/ref-metrics-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-metrics-final-1440.png) |
| start | 390 × 844 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-start-390.png) · [Aigentika](../evidence/2026-12-15/local-start-390.png) |
| cases | 390 × 844 | 7130 | 0 | [Armory](../evidence/2026-12-15/ref-cases-390.png) · [Aigentika](../evidence/2026-12-15/local-cases-390.png) |
| workflow | 390 × 844 | 8280 | 0 | [Armory](../evidence/2026-12-15/ref-workflow-390.png) · [Aigentika](../evidence/2026-12-15/local-workflow-390.png) |
| dialog | 390 × 844 | 8280 | 620 | [Armory](../evidence/2026-12-15/ref-dialog-390.png) · [Aigentika](../evidence/2026-12-15/local-dialog-390.png) |
| performance | 390 × 844 | 10530 | 0 | [Armory](../evidence/2026-12-15/ref-performance-390.png) · [Aigentika](../evidence/2026-12-15/local-performance-390.png) |
| training · вкладка 3 | 390 × 844 | 14700 | 0 | [Armory](../evidence/2026-12-15/ref-training-390.png) · [Aigentika](../evidence/2026-12-15/local-training-390.png) |
| reviews · пустой блок до исправления | 390 × 844 | 17720 | 0 | [Armory](../evidence/2026-12-15/ref-reviews-390.png) · [Aigentika](../evidence/2026-12-15/local-reviews-390.png) |
| articles | 390 × 844 | 21420 | 0 | [Armory](../evidence/2026-12-15/ref-articles-390.png) · [Aigentika](../evidence/2026-12-15/local-articles-390.png) |
| start | 1024 × 768 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-start-1024.png) · [Aigentika](../evidence/2026-12-15/local-start-1024.png) |
| cases | 1024 × 768 | 4710 | 0 | [Armory](../evidence/2026-12-15/ref-cases-1024.png) · [Aigentika](../evidence/2026-12-15/local-cases-1024.png) |
| workflow | 1024 × 768 | 5900 | 0 | [Armory](../evidence/2026-12-15/ref-workflow-1024.png) · [Aigentika](../evidence/2026-12-15/local-workflow-1024.png) |
| dialog | 1024 × 768 | 5900 | 0 | [Armory](../evidence/2026-12-15/ref-dialog-1024.png) · [Aigentika](../evidence/2026-12-15/local-dialog-1024.png) |
| performance | 1024 × 768 | 7360 | 0 | [Armory](../evidence/2026-12-15/ref-performance-1024.png) · [Aigentika](../evidence/2026-12-15/local-performance-1024.png) |
| training · вкладка 3 | 1024 × 768 | 10650 | 0 | [Armory](../evidence/2026-12-15/ref-training-1024.png) · [Aigentika](../evidence/2026-12-15/local-training-1024.png) |
| reviews · пустой блок до исправления | 1024 × 768 | 12800 | 0 | [Armory](../evidence/2026-12-15/ref-reviews-1024.png) · [Aigentika](../evidence/2026-12-15/local-reviews-1024.png) |
| articles | 1024 × 768 | 14780 | 0 | [Armory](../evidence/2026-12-15/ref-articles-1024.png) · [Aigentika](../evidence/2026-12-15/local-articles-1024.png) |
| start | 1440 × 900 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-start-1440.png) · [Aigentika](../evidence/2026-12-15/local-start-1440.png) |
| cases | 1440 × 900 | 4070 | 0 | [Armory](../evidence/2026-12-15/ref-cases-1440.png) · [Aigentika](../evidence/2026-12-15/local-cases-1440.png) |
| workflow | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-workflow-1440.png) · [Aigentika](../evidence/2026-12-15/local-workflow-1440.png) |
| dialog · фазы 3 и 4 | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-dialog-1440.png) · [Aigentika](../evidence/2026-12-15/local-dialog-1440.png) |
| performance | 1440 × 900 | 6620 | 0 | [Armory](../evidence/2026-12-15/ref-performance-1440.png) · [Aigentika](../evidence/2026-12-15/local-performance-1440.png) |
| training · вкладка 3 | 1440 × 900 | 9370 | 0 | [Armory](../evidence/2026-12-15/ref-training-1440.png) · [Aigentika](../evidence/2026-12-15/local-training-1440.png) |
| reviews · пустой блок до исправления | 1440 × 900 | 11620 | 0 | [Armory](../evidence/2026-12-15/ref-reviews-1440.png) · [Aigentika](../evidence/2026-12-15/local-reviews-1440.png) |
| articles | 1440 × 900 | 12610 | 0 | [Armory](../evidence/2026-12-15/ref-articles-1440.png) · [Aigentika](../evidence/2026-12-15/local-articles-1440.png) |
| reviews-final · после перезагрузки | 390 × 844 | 17720 | 0 | [Armory](../evidence/2026-12-15/ref-reviews-final-390.png) · [Aigentika](../evidence/2026-12-15/local-reviews-final-390.png) |
| reviews-final · после перезагрузки | 1024 × 768 | 12800 | 0 | [Armory](../evidence/2026-12-15/ref-reviews-final-1024.png) · [Aigentika](../evidence/2026-12-15/local-reviews-final-1024.png) |
| reviews-final · после перезагрузки | 1440 × 900 | 11620 | 0 | [Armory](../evidence/2026-12-15/ref-reviews-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-reviews-final-1440.png) |
| chat-final · состояние 3 | 1440 × 900 | 5310 | 0 | [Armory](../evidence/2026-12-15/ref-chat-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-chat-final-1440.png) |
| articles-final · после выравнивания | 390 × 844 | 21420 | 0 | [Armory](../evidence/2026-12-15/ref-articles-final-390.png) · [Aigentika](../evidence/2026-12-15/local-articles-final-390.png) |
| articles-final · после выравнивания | 1024 × 768 | 14780 | 0 | [Armory](../evidence/2026-12-15/ref-articles-final-1024.png) · [Aigentika](../evidence/2026-12-15/local-articles-final-1024.png) |
| articles-final · после выравнивания | 1440 × 900 | 12610 | 0 | [Armory](../evidence/2026-12-15/ref-articles-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-articles-final-1440.png) |
| cases-hover · наведение на Cigna | 1440 × 900 | 4010 | 0 | [Armory](../evidence/2026-12-15/ref-cases-hover-1440.png) · [Aigentika](../evidence/2026-12-15/local-cases-hover-1440.png) |
| articles-hover · наведение на первую статью | 1440 × 900 | 12610 | 0 | [Armory](../evidence/2026-12-15/ref-articles-hover-1440.png) · [Aigentika](../evidence/2026-12-15/local-articles-hover-1440.png) |
| nav · меню раскрыто | 390 × 844 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-nav-390.png) · [Aigentika](../evidence/2026-12-15/local-nav-390.png) |
| nav · меню раскрыто | 1024 × 768 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-nav-1024.png) · [Aigentika](../evidence/2026-12-15/local-nav-1024.png) |
| nav · меню раскрыто | 1440 × 900 | 0 | 0 | [Armory](../evidence/2026-12-15/ref-nav-1440.png) · [Aigentika](../evidence/2026-12-15/local-nav-1440.png) |
| tab1 · разные фазы | 390 × 844 | 14700 | 0 | [Armory](../evidence/2026-12-15/ref-tab1-390.png) · [Aigentika](../evidence/2026-12-15/local-tab1-390.png) |
| subscribe · до правки | 390 × 844 | 23862 | 0 | [Armory](../evidence/2026-12-15/ref-subscribe-390.png) · [Aigentika](../evidence/2026-12-15/local-subscribe-390.png) |
| footer · до правки | 390 × 844 | 24435 | 0 | [Armory](../evidence/2026-12-15/ref-footer-390.png) · [Aigentika](../evidence/2026-12-15/local-footer-390.png) |
| tab1 | 1024 × 768 | 10650 | 0 | [Armory](../evidence/2026-12-15/ref-tab1-1024.png) · [Aigentika](../evidence/2026-12-15/local-tab1-1024.png) |
| tab4 | 1024 × 768 | 10650 | 0 | [Armory](../evidence/2026-12-15/ref-tab4-1024.png) · [Aigentika](../evidence/2026-12-15/local-tab4-1024.png) |
| subscribe · до правки | 1024 × 768 | 16869 | 0 | [Armory](../evidence/2026-12-15/ref-subscribe-1024.png) · [Aigentika](../evidence/2026-12-15/local-subscribe-1024.png) |
| footer · до правки | 1024 × 768 | 17134 | 0 | [Armory](../evidence/2026-12-15/ref-footer-1024.png) · [Aigentika](../evidence/2026-12-15/local-footer-1024.png) |
| subscribe · до правки | 1440 × 900 | 14465 | 0 | [Armory](../evidence/2026-12-15/ref-subscribe-1440.png) · [Aigentika](../evidence/2026-12-15/local-subscribe-1440.png) |
| footer · до правки | 1440 × 900 | 14692 | 0 | [Armory](../evidence/2026-12-15/ref-footer-1440.png) · [Aigentika](../evidence/2026-12-15/local-footer-1440.png) |
| tab1-final | 390 × 844 | 14700 | 0 | [Armory](../evidence/2026-12-15/ref-tab1-final-390.png) · [Aigentika](../evidence/2026-12-15/local-tab1-final-390.png) |
| subscribe-final | 390 × 844 | 23862 | 0 | [Armory](../evidence/2026-12-15/ref-subscribe-final-390.png) · [Aigentika](../evidence/2026-12-15/local-subscribe-final-390.png) |
| footer-final | 390 × 844 | 24435 | 0 | [Armory](../evidence/2026-12-15/ref-footer-final-390.png) · [Aigentika](../evidence/2026-12-15/local-footer-final-390.png) |
| subscribe-final | 1024 × 768 | 16869 | 0 | [Armory](../evidence/2026-12-15/ref-subscribe-final-1024.png) · [Aigentika](../evidence/2026-12-15/local-subscribe-final-1024.png) |
| footer-final | 1024 × 768 | 17134 | 0 | [Armory](../evidence/2026-12-15/ref-footer-final-1024.png) · [Aigentika](../evidence/2026-12-15/local-footer-final-1024.png) |
| subscribe-final | 1440 × 900 | 14465 | 0 | [Armory](../evidence/2026-12-15/ref-subscribe-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-subscribe-final-1440.png) |
| footer-final | 1440 × 900 | 14692 | 0 | [Armory](../evidence/2026-12-15/ref-footer-final-1440.png) · [Aigentika](../evidence/2026-12-15/local-footer-final-1440.png) |

### Подписка и подвал, 15 декабря 2026 года

Обе вкладки открыты на маршруте `/` по URL выше. [Замеры форм и подвала](../evidence/2026-12-15/footer.json) содержат данные до и после правки. Сравнение вкладок Features дополнено состояниями 1 и 4 на 1024, состоянием 1 на 390. В первой попытке tab1-390 оригинал переключился на 2, в tab1-final-390 с обеих сторон состояние 1.

На 1024 локальная форма начиналась при X 542 вместо 40, ширина 442 вместо 400. На 390 Y был больше на 19.5 px. После исправления ширина формы 400, 400 и 310 px, высота 52 px, padding 6 px, gap 8 px, фон rgba(255,255,255,0.2). Кнопка 150 × 40 или 130 × 40 при 390, начальная прозрачность 0.7. Фоновое видео использует contrast(1.39) grayscale(1) при opacity 0.6. Текстура поверх фона повторяется с шагом 93.5 px и opacity 0.13.

В подвале блок знака 120 × 152 с началом на 50 px ниже верха подвала. Сохранён пользовательский знак Aigentika. В оригинале при 1440 × 900 и Y 14692 наведение на первую ссылку меняет X текста с 400 на 422 и выводит стрелку при X 400. Локально измерены те же координаты. Параметры пружины в модуле script_main.98ICUllA.mjs — 0.4 с, bounce 0.2.

Тест формы проводился только на http://127.0.0.1:4173/ при 1440 × 900, scroll (0, 14465). Пустое и ошибочное значение оставляют Disabled и выводят сообщения на русском языке. После корректного адреса отображается Default и [уведомление о демонстрационном режиме](../evidence/2026-12-15/local-newsletter-demo-1440.png). Новых записей в performance resource timing за три попытки не появилось.

**Fresh pass:** See [AUDIT_RESTART_2026-11-22.md](AUDIT_RESTART_2026-11-22.md). The earlier measurements below are historical and are not inputs to the restarted reconstruction.

Reference: [https://armory.framer.ai/](https://armory.framer.ai/). Prior technical analysis exists in the user’s `armory-audit-and-codex-prompt.md`; the measurements below were checked on the live page in this session.

## Fresh homepage audit — 27 November 2026

This pass supersedes the historical homepage geometry below. The observed route was `https://armory.framer.ai/`; the comparison route was `http://127.0.0.1:4173/`. Both pages were inspected through the same Chrome DevTools CDP session at DPR 1. No internal route was included in this pass because the requested scope was the homepage only.

| Viewport | Reference document | Local document | Horizontal overflow | State |
|---|---:|---:|---:|---|
| 1440 × 900 | 15,595 px | 15,593 px | none | menu closed, default motion |
| 1024 × 768 | 17,904 px | 17,904 px | none | menu closed, default motion |
| 390 × 844 | 25,281 px | 25,281 px | none | menu closed, default motion |

Measured section starts used for paired captures (scroll offsets in CSS pixels):

| Section | 1440 | 1024 | 390 |
|---|---:|---:|---:|
| Hero | 0 | 0 | 0 |
| Case studies | 3,714.5 | 4,359 | 5,485 |
| Product/workbench | 4,987 | 5,597 | 7,999 |
| Performance | 6,298 | 7,054 | 10,116 |
| Approach | 7,955 | 8,687 | 12,260 |
| Features | 9,136 | 10,321 | 14,360 |
| Integrations | 10,197 | 11,601 | 16,454 |
| Testimonials | 11,303 | 12,443 | 17,300 |
| Articles | 12,294 | 13,868 | 19,700 |
| FAQ | 13,380 | 15,556 | 22,291 |
| Newsletter | 14,351 | 16,799 | 23,762 |
| Footer capture | 14,695 | 17,136 | 24,388 |

The reference and clone were captured at identical viewport and scroll values. Section pairs are stored as `reference-capture-2026-11-27/ref-home-{viewport}-{section}.png` and `local-home-{viewport}-{section}.png`. Full-page capture was deliberately not used as evidence because Chrome cannot produce a reliable single texture for these page heights; the old `local-home-1024-full.png` is not a verification artifact.

### Focused intro, services and statistics correction — 27 November 2026

Fresh reference observations were made on `/` with the menu closed, default motion and DPR 1. The corresponding local evidence is in `evidence/2026-11-27/home/`.

| Viewport | Reference geometry | Local geometry after correction |
|---|---|---|
| 1440 × 900 | intro `y=900 h=755.406`; services `y=1655.406 h=558.398`; statistics `y=2213.805 h=750.703` | intro `y=900 h=755.398`; services `y=1655.398 h=558.391`; statistics `y=2213.789 h=750.695` |
| 1024 × 768 | intro `y=915 h=588.406`; services `y=1503.398 h=1365.922`; statistics `y=2869.320 h=739.898` | intro `y=915 h=588.398`; services `y=1503.398 h=1365.914`; statistics `y=2869.313 h=739.891` |
| 390 × 844 | intro `y=830.195 h=729.813`; services `y=1560.008 h=2253.094`; statistics `y=3813.102 h=921.898` | intro `y=830 h=730.008`; services `y=1560.008 h=2253.094`; statistics `y=3813.102 h=921.891` |

Observed service assets and typography:

- Four provider badges use the original Grok, Gemini, OpenAI and Perplexity raster resources. At 1440 px their 54 px circles begin at `x=384, 423, 462, 501`, `y=1095`.
- The four service illustrations were extracted from the live SVG DOM, including all path fills, strokes and gradients. Desktop boxes are `132×151`, `182×173`, `112×167`, `122×152`; tablet scales them to 120%, phone to 140%.
- Desktop service cards are exactly four `360×558.398` columns. Their visual rail is 372 px high; headings are Geist Mono `18/23.4`, descriptions Inter Tight 340 `15/25.5`.
- Statistics values use Inter Tight 340 `58/58` on desktop and `38/38` at 1024/390. The desktop value origins are `x=400, 760, 1120`, `y=2654.484`, within 0.03 px of the reference `y=2654.508`.
- Counter entry motion was sampled at 390 px: `0/0/0` at entry, `7/6/58` at 300 ms, `11/9/89` at 600 ms, `12/10/98` at 900 ms and final `12ms/10x/99%` by 1200 ms. With `prefers-reduced-motion: reduce`, the final values appeared immediately.
- The dark grain tile is the exact AVIF response used by the reference and is rendered at the observed 93.5 px tile size with 0.13 opacity.

Focused pairs: `reference/local-intro-services-1440x900.png`, `reference/local-services-stats-1440x900.png`, `reference/local-stats-1440x900.png`, plus the corresponding `1024x768` and `390x844` service/statistics captures. The user-directed hero title is now `Будущее с искуственным интеллектом`; fresh local zero-scroll captures are `local-hero-1440x900.png`, `local-hero-1024x768.png` and `local-hero-390x844.png` in `evidence/2026-11-27/home/`.

### Restart continuation: Product, Performance and Features — 27 November 2026

The live `/` reference and local `/` route were reopened after the machine restart through the same Chrome DevTools CDP session. Observations used DPR 1, default motion unless noted, the closed menu and the following explicit states.

- Product/Workbench, 1440 × 900 at `scrollY=4987`: the reference keeps the same workflow graph visible in both AI AGENT and AI CHAT; only the selected button changes. The local chat-only sphere was therefore removed from the visible state. The aligned local node boxes are `x=495,613,731,931,1047` on the first row and `x=761,879,997` on the second, with first-row `y=582`; these match the observed reference placement within approximately 2 px. The graph remains pointer- and keyboard-pannable and its connection pulse still pauses offscreen. Evidence: `reference-product-agent-1440x900.png` and `local-product-chat-1440x900-aligned.png`.
- Product mobile geometry, 390 × 844: reference/local H2 absolute positions are `y=8206.6/8206.5`; the Workbench outer boxes start at `y=8417.4/8411.5`. The earlier reference image that showed an empty lower viewport was an incomplete rendered frame and was not used as evidence.
- Performance, 1440 × 900 at `scrollY=6500`: all three upper cards measure approximately `426.7×448` in the reference and local build. The reference System Load visual uses a `288×288` outer container, a roughly `232×232` progress ring and a `151×151` inner field; the local gauge was corrected to those dimensions while retaining its viewport-entry animation. Evidence: `reference/local-performance-panels-1440x900.png` and timed `*-t2000.png` captures.
- Features / Analysis, 1440 × 900 at `scrollY=9136`, ANALYSIS selected: the reference browser frame is approximately `400×560` at `x=160,y=656`. The corrected local frame is `403.2×560` at `x=158.4,y=653.5`, with the score card inset by approximately 30 px horizontally and 80 px vertically. Evidence: `reference-feature-analysis-1440x900-fresh2.png` and `local-feature-analysis-1440x900-browser-fixed.png`.
- Features mobile, 390 × 844 at `scrollY=14360`: the two-by-two tab grid begins at approximately `y=481` in both builds. A second reference capture was required after lazy rendering; the pre-render blank image is not treated as evidence.

### Fresh observed behavior

- Mobile menu: opened at 390 × 844, then closed with Escape. Local `aria-expanded`, overlay visibility and the `menu-open` body state followed the visual state. Pair: `ref/local-home-390-menu-open.png`.
- Features: Discovery, Analysis, Training and Deploy were selected individually and captured at 390 × 844. Pairs: `ref/local-home-390-feature-{discovery,analysis,training,deploy}.png`.
- FAQ: the Security category was selected and a question was expanded locally. Pair: `ref/local-home-390-faq-security.png`; accessibility snapshots are stored beside the images.
- Newsletter: a valid email produced `Демонстрационный режим: рассылка пока не подключена.` The local form has no action or method and made no request to the reference endpoint.
- Workbench: the graph moved by keyboard in 12 px increments and supports pointer capture. Its connection pulse was `running` while visible and `paused` offscreen.
- Reduced motion: after loading the page with `prefers-reduced-motion: reduce`, all four videos were paused at 0 s; the workbench pulse had no animation; metric values resolved to their final values when each metric card entered the viewport (15, 99%, 6M, SLA 99%, 345, 152, 115).
- Inter Tight: the official local variable Cyrillic and Latin WOFF2 subsets load without a runtime CDN. `document.fonts.check('340 16px "Inter Tight"', 'Русский текст')` returned true; the Russian H1 and section headings computed to `"Inter Tight", sans-serif` at weight 340. Geist Mono remains limited to explicitly monospace elements.
- Local runtime: no console error, warning or issue remained after the final reload. All 41 observed initial requests completed with 200/206/304 status; no 404 was observed.

### Fresh measured visual exceptions

The page-length and section-coordinate contracts match, but pixel identity is not established. The three Approach icons, six Workbench stack marks, toolbar/node marks and four product-benefit icons now use exact SVG definitions extracted from the live reference DOM. The Workbench node arrangement and pulse timing remain reconstructed, although Agent/Chat switching, the live sphere and graph panning are interactive. The performance gauge closely follows the measured geometry but its tick/arc drawing is not pixel-identical. Russian copy and Geist produce permitted glyph and line-breaking differences; the most conspicuous mobile headings were shortened to preserve the reference composition (`Логика в масштабе`, `О нейронной логике`). Dynamic video/particle frames can also differ in matched screenshots unless captured at a synchronized media time. All final section captures explicitly forced `scroll-behavior: auto` before setting their recorded offsets.

## Routes discovered

| Group | Paths |
|---|---|
| Landing | `/` |
| Top level | `/about`, `/pricing`, `/project`, `/articles`, `/contact` |
| Cases | `/project/cigna-smart-health-systems`, `/project/aetna-health-data-ecosystem`, `/project/anthem-neural-care-network`, `/project/cvs-smart-supply-chain-hub`, `/project/united-ai-security-protocol` |
| Articles | `/articles/what-it-takes-to-turn-ai-into-a-business-asset`, `/articles/why-your-ai-outputs-feel-inconsistent`, `/articles/from-prompting-to-systems-the-real-shift-in-ai`, `/articles/why-most-ai-automations-fail-after-launch`, `/articles/your-ai-isn%E2%80%99t-broken.-your-data-is.` |
| Policies | `/policies/terms-conditions`, `/policies/privacy-policy` |

## Layout observations

| Measure | Desktop | Mobile |
|---|---:|---:|
| Viewport sampled | 1440×900 | 390×844 |
| Hero H1 font | Inter Display 400, 100px / 100px | Inter Display 400, 54px / 54px |
| Hero H1 bounding box | x=40, y≈418, w=600, h=200 | x=40, y=150, w=310, h=108 |
| Hero media | H.264 1920×1080 MP4, monochrome CSS treatment | Same background, portrait crop |
| Desktop homepage length | ≈15,595 px at capture | ≈25,281 px at capture |
| H2 locations, 1440 | Case Studies y≈3921; Product y≈5203; Features y≈9372; FAQ y≈13627 | Responsive sections expand vertically |

At desktop, branding occupies top left and menu top right. Services and partner marks sit in the upper right of the hero. Main heading, supporting paragraph and small white CTA sit in the bottom left. At mobile, the H1 begins 150px from the top; CTA follows it; service labels appear near 535px; partner marks sit near the lower edge. A grid of faint vertical rules persists through the page.

The main landing page contains an introductory letter reveal, four service descriptions, a lower video, counters, three cases, a node-flow panel, metric cards, an approach video, four feature tabs with an ASCII sphere in Discovery, integration logos, testimonials, articles, FAQ, newsletter, and footer. The observed Canvas is 2D, roughly 1350 glyph particles on a Fibonacci sphere, rotating with pointer repulsion. The published `ImagePixels` WebGL shader module was previously identified, but live activation was not verified here. Rive was not confirmed.

## Content and interactions checked

- Pricing monthly: Starter $1,500; Growth $3,000; Enterprise $8,000. Clicking the actual YEAR switch changed them to $16,000, $33,000 and $90,000. Both price periods are shown in the reconstruction.
- Contact shows Name, Email, Location, Budget and Message fields. Location choices observed: Amsterdam, Barcelona. Budget choices observed: $2,000–$5,000, $6,000–$10,000, Unlimited.
- The original Framer site has menu, FAQ categories Overview/Security/Protocols/Licensing, feature tabs Discovery/Analysis/Training/Deploy and a sign-up form. Public form submission was deliberately not exercised.
- Original public files gathered: hero MP4; three case images; several responsive raster assets and a decorative SVG tile. Secondary video URLs and exact font URL remain in `src/data.js` / `src/style.css`. Direct browser asset export of the secondary videos timed out; their exact bytes are not bundled.

## Stack inference and evidence limits

Published DOM exposes Framer-generated React markup and CSS variants. Live DOM shows four native video elements on home. Initial source analysis found Motion, IntersectionObserver counters, a Canvas 2D particle component and an `ImagePixels` shader module. Network and full DevTools request timing could not be captured directly in this environment; no timing or network completeness claim is made. Crawlbase MCP was not available among enabled tools. Browser Playwright-based DOM evaluation and media download were available.

## 23 декабря 2026 года — нижняя привязка Hero и Safari fallback

Chrome DevTools, маршрут `/`, меню закрыто. Замеры локальной Aigentika после правки выполнены при scroll `(0,0)` на 1440 × 900, 1024 × 768, 390 × 844, 2541 × 1301, 1366 × 768 и 1200 × 675. На ширинах от 1200 px Hero получил нижнее выравнивание через grid. У блока `.hero-copy` нижний край CTA располагается на 40 px выше нижнего края Hero. Зафиксированные координаты CTA — `x=40, y=820, w=200, h=40` при 1440 × 900, `x=40, y=688, w=200, h=40` при 1366 × 768 и `x=40, y=595, w=200, h=40` при 1200 × 675. При 2541 × 1301 CTA имеет `y=1220,6`, что сохраняет нижний отступ 40 px. На 1024 × 768 и 390 × 844 действуют прежние responsive-позиции `y=420,4` и `y=410,6`.

Скриншоты локального Hero находятся в `evidence/2026-12-23/hero/` под именами `local-1440.png`, `local-1366.png`, `local-1200.png`, `local-1024.png`, `local-390.png` и `local-2541.png`. До изменения исходный desktop `.hero-copy` имел фиксированный `top=318,2px`, после изменения блок следует нижнему краю секции.

Для Safari/WebKit проверен тот же локальный MP4 и опубликованный `https://aigentika.ru/assets/hero.mp4`. Контрольные суммы совпали, формат ответа `video/mp4`, диапазонные запросы `206`, кодек H.264, разрешение 1920 × 1080. При политике Safari, требующей пользовательского действия, первый вызов `play()` возвращает `NotAllowedError`, поэтому подключён локальный кадр `hero-poster.webp`, а после `click`, `touchend` или `keydown` запуск повторяется. В изолированном WebKit-тесте до клика отображался poster, после доверенного клика `currentTime` стал больше нуля и `paused=false`. За пределами viewport видео получает `autoplay=false` и останавливается.
