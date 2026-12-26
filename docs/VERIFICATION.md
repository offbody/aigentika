# Fidelity and verification report

## 26 декабря 2026 года — повторная проверка шапки и ленты

После обновления на ширинах 320, 390, 1024, 1280 и 1440 px все четыре направления занимают по одной строке, горизонтального переполнения документа нет. Шаг повтора ленты 2442 px при полной ширине 4884 px, зазор 56 px, цикл 49 с. В тексте под первым экраном проверены Qwen и упоминание локального и облачного подключения. Подпись рядом со знаком показана в шапке главной. При открытом меню она тёмная на 390 px и белая на 1280 px. Escape закрывает меню на обеих ширинах. На 390 и 1024 px при прокрутке сохраняется пересечение фиксированной шапки с иконками, также наблюдаемое в Armory. Проверено в Chrome, в других браузерах повторная проверка не проводилась. `npm run verify` прошёл, проверены 72 локальные ссылки, 35 условий и 18 маршрутов.

## 26 декабря 2026 года — первый экран

На 1200 × 675 и 1280 × 679 кнопка расположена под описанием с промежутком 36 px. При 1281 × 679, 1366 × 768, 1440 × 900 и 2541 × 1301 она справа от описания. На 1024 × 768 и 390 × 844 сохранены исходные координаты. Горизонтального переполнения нет. Размеры шрифтов и кнопки не изменились относительно замеров до правки.

В Chrome загрузились 15 разных логотипов и их дубликаты для бесшовного цикла. На десктопе непрозрачность 0,32. Через 2292 px начинается повтор, весь ряд занимает 4584 px, длительность цикла 46 с. При прокрутке за пределы экрана анимация приостанавливается. При сокращении движения лента неподвижна и видео на паузе. Снимки `logos-15.png` (сравнение размеров с повышенным контрастом) и `reduced-1280.png` находятся в `evidence/2026-12-26/hero/`. Предупреждений и ошибок в консоли локальной страницы не обнаружено.

`npm run verify` завершился успешно. Проверены 72 локальные ссылки, 35 условий соответствия и 18 маршрутов.

## 16 декабря 2026 года — обновление /contact

Вместо фотографии здания в форме теперь используется `public/assets/aigentika-contact.png`. Проверены загрузка исходного PNG, сохранение пропорций и неизменная геометрия формы на ширинах 1440, 1024 и 390 px. Горизонтального переполнения нет. `npm run verify` завершился с кодом 0.

## 16 декабря 2026 года — размер логотипов

У Сбера и РЖД изменена видимая область SVG, контуры исходных знаков сохранены. Для пяти знаков настроен отдельный масштаб с сохранением пропорций. Лента по-прежнему занимает 1790 px за два повтора, цикл 35,8 с. После правок `npm run verify` завершился с кодом 0. На ширинах 1440, 1024 и 390 px горизонтального переполнения документа нет. Сохранилась прежняя разница в положении ленты на телефоне, локально на 136 px ниже Armory.

## 16 декабря 2026 года — целевые проверки главной и /contact

- `npm run verify` завершился с кодом 0. Сборка Vite прошла, проверены 56 ссылок на ресурсы, 35 условий соответствия и 18 маршрутов. В Chrome для локальных / и /contact при итоговой проверке список ошибок и предупреждений пуст.
- В Chrome DevTools при 1440 × 900, 1024 × 768 и 390 × 844 координаты и размеры формы, пяти групп полей и кнопки совпали с Armory при округлении до 0,1 px. До правок при 1024 px ширина самой формы была 432 px. При 390 px правая граница последнего поля первой строки была x=417. Теперь горизонтального переполнения нет.
- Переход с главной по «Запросить демо» открыл /contact при y=0. Проверены пустое имя, неверная почта, выбор Санкт-Петербурга и бюджета, пустое сообщение, изменение состояния кнопки и локальная отправка. Tab ведёт с сообщения на кнопку, затем на следующее поле без дублирования фокуса. Кадры `application-from-home.png`, `local-submit-390.png` и `final-focus-submit-390.png`. Проверка запросов ресурсов в локальной форме не выявила сторонних загрузок. Серверная обработка заявок не подключена.
- Все пять SVG загрузились. Проверены открытие меню и закрытие через Escape на трёх ширинах. В секции видео нет ссылок, кнопок, фокуса или iframe. Щелчок не открыл просмотр. За пределами экрана фоновое видео остановилось. С включённым сокращением движения при 1440 × 900 лента и видео остановлены.
- Намеренные отличия от Armory включают локальный бренд, русский текст, шрифт, набор компаний, список моделей, форму крестика, отсутствие адреса, перехода к видео и крупной надписи внизу. Вместо карты использовано существующее фото здания. Рублёвые диапазоны выбраны для демо, без валютного пересчёта.
- Видеосекция начинается у локальной версии примерно на 51 px раньше на десктопе и на 33 px раньше на телефоне. Сравнение велось от начала блока. Кадры видео и анимации не синхронизированы. Полное попиксельное совпадение страницы не проверялось. Доказательства в локальной папке `evidence/2026-12-16/site-update/`, которая исключена из Git.

## Главная страница, 16 декабря 2026 года

[Журнал, координаты и состояния](AUDIT.md) · [Снимки и JSON](../evidence/2026-12-16/) · [Разница пикселей](../evidence/2026-12-16/diff.json)

- Через Chrome DevTools проверен маршрут `/` на 1792 × 964, 1440 × 900, 1024 × 768 и 390 × 844. Проверены размеры и парность 182 файлов PNG, включая промежуточные кадры. Контрольные имена перечислены в журнале. Отдельно проверены все 27 видимых экземпляров основных кнопок на этих ширинах. На телефоне кнопки демо нет в обеих версиях. У подписей нет выхода за видимую область по горизонтали или вертикали в обычном состоянии. Горизонтального переполнения документа не обнаружено.
- На 1792 проверено наведение на семь кнопок. На 1792 и 390 проверено состояние `:focus-visible` после Tab с программным переводом фокуса и измерена ширина подписей в режиме уменьшенного движения. Полный порядок обхода клавишей Tab и покадровое совпадение переходов в этом проходе не установлены. Формы не отправлялись.
- Средняя абсолютная разница каналов RGB на участке 150 × 80 px под кнопкой проектов снизилась с 12,44–12,53 до 0,28–0,36 из 255. Для самой кнопки она составляет 14,08–16,07 из 255 с учётом разных надписей и фазы значка. Повторный расчёт выполняет `node evidence/2026-12-16/check.mjs`.
- `npm run verify` завершился с кодом 0. Сборка, 56 ссылок на локальные ресурсы, 35 проверок реализации и генерация 18 маршрутов прошли. В консоли локальной вкладки после последней сборки не было ошибок или предупреждений. В записи ресурсов этой страницы не было ответов с кодом 400 и выше или внешних HTTP-загрузок. Браузерная проверка ограничена главной.
- На 1440 и 1792 русский H1 занимает три строки вместо двух, верх выше на 100 px при совпадающем положении кнопки. На 1024 ширина поля 900 вместо 560 px. На 390 кегль около 47 вместо 54 px и кнопка ниже на 33 px. У прочих основных кнопок отклонение вертикальной позиции до 0,9 px. Высота документа отличается максимум на 1 px. Для сохранения композиции изменены ширины некоторых заголовков и сокращены русские фразы. По сравнению с исходником остаются другой логотип, шрифты, язык, переносы описаний и отсутствие плашки Framer.
- Видеокадры, движение значков, ленты и автоматические демонстрации могут находиться в разных фазах. Контрольные снимки не подтверждают полное совпадение всех состояний меню, Canvas, вкладок, FAQ, форм или всех промежуточных ширин. Ранее описанные ограничения вне этой проверки сохраняются.

## Текст под первым экраном, 15 декабря 2026 года

В [сравнении](AUDIT.md) ширина основного текста и количество его строк совпали при 375, 390, 768, 810, 1024, 1200, 1440, 1600, 1792 и 1920 px. Горизонтального переполнения документа в этих замерах нет. Ранее сделанные снимки блока заменены в качестве контрольных примеров парами intro-width. При 768 px начало блока ниже на 81 px из-за высоты предыдущего экрана. При 810 px в русском пояснении на одну строку больше (+27.2 px). Текст и размеры шрифта сохранены. Прокрутка продолжает менять подсветку. Проверка npm run verify прошла.

## Интерактивные блоки главной, 15 декабря 2026 года

Область ручной проверки ограничена главной страницей. [Журнал наблюдений и ссылки на PNG](AUDIT.md) содержит 97 пар, в том числе исходные дефекты, промежуточные кадры и повторные проверки. Перед сравнением см. состояние и время в [первом журнале](../evidence/2026-12-15/measurements.json), [повторных замерах](../evidence/2026-12-15/follow-up.json) и [замерах подвала](../evidence/2026-12-15/footer.json).

### Что проверено

- Сохранённый экспорт Armory hCRRNw-rCAmvXyrWZSZyJZcnHSIQET1HiWGf-XGg_Lg.BTcxVj7w.mjs используется при сборке модулей сцен. Из него взяты компоненты, SVG и переходы вместе с соответствующей версией Framer и React. Маршрутизацией и локализацией управляет Aigentika. Генератор привязан к этой версии экспорта. При замене исходных модулей требуется проверка имён и границ извлечения.
- Карточки услуг проверены после прорисовки на всех ширинах и во время прорисовки на 1440. Точки выводятся из исходного PNG, линии иконок рисуются в SVG. При 1440 на области 1440 × 372 от Y 186 среднее абсолютное различие каналов RGB 5.85 из 255. Различаются 454524 из 535680 пикселей, у 247 разница больше 32 хотя бы в одном канале. Это сравнение области графики, без переводов.
- Два режима workbench действительно имеют разную графику. Это уточняет ноябрьские записи. В работе проверены выбор обоих режимов, автоматическая смена состояний, указатель и [клавиатура](../evidence/2026-12-15/keyboard.json). В режиме ограниченного движения статический холст менялся при движении мыши и оставался неизменным после остановки. При уходе за пределы видимой области граф и холст выгружаются. Возврат может запустить цикл с первой фазы.
- Для целых кадров workflow ошибка RGB по ширинам 1440, 1024 и 390 составляет 6.67, 7.88 и 10.45 из 255. Для chat-final-1440 она равна 6.52, performance-1440 — 7.62, training-1440 — 10.64. Метрика учитывает перевод, иной логотип, фон, шрифт и разную фазу. Она не позволяет вычислить процент соответствия.
- Сохранены сравнения счётчиков, услуг, видеопревью, показателей производительности, подхода, интеграций, проектов, отзывов, статей и FAQ. Все четыре вкладки Features проверены на каждой ширине. Для первой вкладки на 390 использовать tab1-final. Для третьей на 390 и 1024 использовать training. Ссылки проектов и статей сохраняют исходные пути. При наведении на первую карточку в каждой группе проверены фильтры.
- Видеопревью открывалось и закрывалось. Встроенный YouTube загружается по действию пользователя. Полное воспроизведение и поведение стороннего сервиса не подтверждены. Фоновый ролик берётся из локального WebM. Кнопки, раскрытие и закрытие меню, Escape, категории и второй вопрос FAQ проверялись отдельно. Для подписки локально испытаны пустой адрес, некорректный адрес и демонстрационная отправка без сетевого запроса. Интерактивная иллюстрация чата не отправляет запросы в модель.
- Проверка через document.fonts и computed styles в Chrome показала локальный Inter Tight, вес 340 на русском H1, и загруженный Geist Mono. Использовано более позднее указание пользователя о шрифте. Пользовательские заголовок и знак сохранены.
- Итоговая команда `npm run verify` завершилась с кодом 0. Сборка прошла, проверены 56 ссылок на ресурсы, 35 условий и серверный рендеринг 18 маршрутов. На проверенных локальных кадрах CDP не показал предупреждений и ошибок консоли, ответов HTTP 4xx/5xx или горизонтального переполнения документа. Для проекта в данном каталоге git status сообщает об отсутствии репозитория.

### Повторяемая проверка изображений

Из корня проекта выполнить

```sh
node evidence/2026-12-15/check.mjs
node evidence/2026-12-15/compare.mjs services-1440 workflow-1440 workflow-1024 workflow-390 chat-final-1440 performance-1440 training-1440
```

Первая команда читает с диска 194 PNG, сверяет размеры, прокрутку по журналам и распаковывает данные изображений. Скриншоты reviews без суффикса final фиксируют пропущенную загрузку при резком переходе. После исправления см. reviews-final. Для статей использовать articles-final. Для чата на 1440 использовать chat-final. Для формы и подвала использовать subscribe-final и footer-final.

### Оставшиеся расхождения и границы проверки

- Из-за длины русского H1 верх заголовка при 1440 на 100 px выше. На 390 он занимает три строки при кегле 47 вместо двух при 54, CTA ниже на 33 px. На 1024 блок текста шире из-за перевода. Короткие русские подписи в анонсах главной могут отличаться от полных заголовков внутренних страниц.
- При 1440 и 390 высота первого открытого ответа FAQ отличается на одну строку (21 px). Малые смещения сетки отзывов до 0.7 px и верхней границы кнопки статей до 0.8 px сохраняются. Сопоставление картинок не дало попиксельного совпадения.
- Движущиеся сцены не синхронизированы по единому времени. Совпадение всех траекторий указателя, фаз анимаций, работы при возврате из фона, hover/focus/pressed во всех вариантах, точных кривых открытия меню и кадров видео пока не установлено. Проверка reduced motion на локальной странице не устанавливает тождество с оригиналом в этом режиме.
- Все промежуточные ширины, непрерывный клавиатурный обход всей страницы и переходы по истории браузера в этом проходе не проверены. Измерения относятся к разным этапам этой сессии. В подвале сохранены знак и надпись Aigentika, размеры самих букв и форма знака отличаются от Armory. На телефоне текст кнопки сокращён до «Получать». Высоты подвала отличаются не более чем на 0.1 px, вертикальные координаты формы — не более чем на 0.8 px. На сайте отсутствует служебная плашка Framer. Проверка не доказывает тождество каждой анимации.

## Homepage verification update — 27 November 2026

The homepage now has fresh, same-session reference/clone evidence at 1440 × 900, 1024 × 768 and 390 × 844. Reference/local document heights are 15,595/15,593, 17,904/17,904 and 25,281/25,281 px; neither page has horizontal overflow. Existing route-wide evidence is in `reference-capture-2026-11-27/`; the focused intro/services/statistics correction pairs are in `evidence/2026-11-27/home/`. Full-page images exceeding Chrome's texture limit are excluded from proof.

Verified local states in the final build:

- mobile menu open/close and Escape;
- all four Feature tabs, including visible state changes and reduced-motion behavior;
- all four FAQ categories and expanded questions (Security captured as a pair);
- workbench Agent/Chat controls, keyboard/pointer panning and offscreen pulse pause;
- metric entry animation and final values, including a reduced-motion load;
- newsletter validation and local demo-only response;
- viewport-aware videos, all paused at 0 s on a reduced-motion load;
- local Inter Tight Cyrillic load and computed use at weight 340 on Russian headings/UI;
- clean browser console and no failed/404 homepage asset request.

Homepage exceptions still preventing a 100% claim:

1. Product/workbench SVG marks are copied from the live reference, but node arrangement, the local Canvas particle implementation and pulse timing are reconstructed and still differ in transient frames.
2. The performance gauge arc/ticks are CSS reconstruction and retain small raster/geometry differences.
3. Russian text and the user-directed Inter Tight 340 typography produce permitted glyph-width and wrapping differences from English Inter Display. The hero title is the explicit user copy `Будущее с искуственным интеллектом`.
4. Dynamic media and particle frames require synchronized timestamps for a strict pixel diff; the saved section pairs prove layout/state, not identical transient frames.

Therefore the homepage is buildable, responsive, localized and behaviorally exercised, but it is not truthfully certifiable as 100% pixel-identical. Internal routes are outside this verification update.

## Executed checks

| Check | Result |
|---|---|
| Reference opened in interactive browser | Passed for `/` and seven top-level routes: live DOM/CSS, accessibility snapshots, screenshots and Playwright probes. |
| `npm run verify` | Passed on 27 November 2026: build, 54 local asset references, 35 fidelity contracts and SSR markup for all 18 routes. |
| Server-side render of all 18 published routes | Passed: every route produced a heading and footer |
| Local CMS asset validation | Passed: five project records, five article records and 56 directly referenced media/font files resolve locally |
| Source-derived fidelity contract | Passed: 35 project/article CSS and markup contracts extracted from the published Framer modules |
| Local preview at 127.0.0.1 | Passed: Vite served the clone on port 4173; HTTP/SSR checks work |
| Browser verification | Passed through the user-provided Chrome CDP session for the homepage. Historical Playwright child-process failures no longer block Chrome DevTools inspection. |
| Same viewport screenshot comparison | Performed section-by-section for the homepage at 1440, 1024 and 390 px. Geometry and remaining visual exceptions are recorded above; transient video/particle frames are not claimed as synchronized pixel diffs. |
| Git-backed earlier Aigentika site source | Retrieval blocked by DNS resolution for the repository host; existing published version was not changed |

## Correspondence matrix

| Area | Implemented | Verification / remaining discrepancy |
|---|---|---|
| Hero | Original MP4, measured title sizes and desktop/tablet/phone composition, real partner-logo assets in an animated rail, reconstructed pixel-chevron CTA | Correct zero-scroll reference frames exist at all three target widths. Rail timing and CTA transition still require matched-time clone frames. |
| Intro/services | Original Grok, Gemini, OpenAI and Perplexity badges; exact service-card SVG path/gradient definitions extracted from the live DOM; exact 1440/1024/390 card geometry and responsive 100%/120%/140% illustration scales; original lower video source | Static observed vector state and layout are paired at all three widths. Letter-reveal timing remains reconstructed. |
| Cases/articles | Home and listings use the measured layouts. Five project records and five article records come from decoded Framer CMS data. Project details now reproduce the published 75/25 rail, image order and aspect ratios, dynamic hero media/logo, 320/270 px metric cards and 67/54/43 px title preset. Article details reproduce the published 560 px image hero, 75% content rail and source rich-text presets. | The new geometry is contract-checked against published module values but still needs equal-viewport clone screenshots and pixel-diff verification. |
| Product/metrics | Product is an interactive HTML workbench with AI Agent/AI Chat switching, fixed tool rail, branching node graph and animated connection pulse. Both reference modes retain the graph, now mirrored locally. Desktop node coordinates were aligned within approximately 2 px. Metrics remain live HTML; the System Load gauge now uses the measured 288/232/151 px geometry. | Pointer/keyboard panning and offscreen pulse pause work. Exact transient pulse timing and several metric arc/tick details remain approximate. |
| Features / Discovery visual | Four source tabs, exact literal copy, automatic cycling while visible, manual selection and reduced-motion handling. Discovery, Analysis, Training and Deploy have distinct reconstructed visuals based on the published component code; the source pixel texture is local. The Analysis browser/card layers now match the measured desktop frame and insets. | A fresh matched Analysis pair exists at 1440 px. Training/Deploy transient motion and exact spring/interval values still need synchronized runtime confirmation. |
| Integrations/testimonials | Twelve observed integration image resources, pale testimonial theme and functional links | The route-wide asset download completed with 127 successful records and no logged failures. Testimonial card geometry awaits equal-viewport comparison. |
| Menu/FAQ/pricing | Interactive overlay with Escape, four FAQ categories containing all 24 exact source Q/A pairs, measured pricing grid and monthly/yearly values | Desktop menu, phone menu, Security FAQ, Training and yearly pricing reference frames exist. Clone matched-state screenshots and easing measurements remain pending. |
| About | Pale hero, exact four-image rail URLs and 600×400 box sequence, literal studio/mission/value/team copy, four observed portraits and measured heading sequence | Mid-page equal-viewport clone screenshots are still pending. |
| Contact/newsletter | Contact uses the observed two-column form/map geometry and the captured CARTO zoom-16 tile matrix; pan and zoom remain interactive. Forms validate locally. Newsletter uses the observed 626 px source WebM block. | No form submission, by design. CARTO/OSM tiles are display-only third-party requests and may be replaced by downloaded local tiles in the packaging pass. |
| Policies | Exact server-rendered Terms and Privacy copy, `Mar 19, 2026` date, numbered headings, subsections, lists, contact and acknowledgement blocks | Desktop source screenshots exist. Clone pixel comparison and long-page responsive verification remain pending. |
| Typography | Measured responsive H1/H2 sizes, line heights and tracking. Official local Inter Tight variable subsets include Cyrillic and Latin; Geist Mono remains for explicitly monospace elements; Gasoek One remains only where decorative. | `document.fonts` and computed styles confirm Inter Tight renders Russian headings and UI at weight 340. Runtime CSS and font requests contain no Geist Sans primary-font use and no runtime font CDN. |
| Video/shader/Rive | Original hero MP4 and three observed lower WebM resources | No initial route probe exposed a `<canvas>`. Lazy/clicked Canvas or Rive presence is still unconfirmed; no original WebGL behavior is claimed. |

### Focused correction verification — 27 November 2026

- Provider badges are visible above the intro copy at all three breakpoints.
- The services rail uses the four reference SVGs, the reference grain tile, measured card dimensions, measured type sizes and the original 4-column / 2×2 / 1-column breakpoint structures.
- Statistics counters animate from zero to `12ms`, `10x`, `99%` in approximately 1.2 s after viewport entry. The previous 12 px cascade bug is removed; computed value size is 58 px on desktop and 38 px on tablet/phone.
- `prefers-reduced-motion: reduce` resolves all three counters immediately to their final values.
- Final browser reload at 1440 × 900 produced no console messages. All 54 observed requests returned 200, 206 or 304; the four service SVGs, provider icons and `armory-grid.avif` were local requests.
- After the title and typography correction, Chrome computed the H1 as Inter Tight 340 at `100/100`, `68/68` and `46.995/46.995` px for 1440, 1024 and 390 px respectively; all three viewports had zero horizontal overflow. The exact visible copy was `Будущее с искуственным интеллектом`. The console was empty and the only sans font requests were the two local Inter Tight subsets.
- `npm run verify` passed after the correction: build, 56 asset references, 35 fidelity contracts and all 18 routes.

**Compliance status:** 100% correspondence is not established. Source content coverage is now substantially higher and the project is buildable, but visual and behavioral equivalence still lacks same-viewport clone screenshots and measured diffs. A successful build does not prove visual equivalence.

## Changes from the fresh evidence pass

- Replaced fake Unicode partner names with the five observed partner image resources.
- Replaced three generic case cards on the home page with the published row/image structure.
- Rebuilt the product graph as an interactive, responsive workbench.
- Moved Features tabs across the full section and matched their phone 2×2 arrangement.
- Corrected the Approach breakpoint: the media stacks at tablet size and measures 700 px high on phone.
- Replaced service rows with four independent animated visual cards and restored the large post-statistics video block.
- Corrected the published theme sequence: Case studies, Approach, Testimonials, Articles and FAQ use pale backgrounds; the fixed header changes tone by section.
- Replaced twelve Unicode integration placeholders with the twelve observed image resources.
- Rebuilt `/about`, `/pricing`, `/project`, `/articles` and `/contact` from fresh route screenshots, literal snapshots and measured heading/page coordinates.
- Rebuilt the newsletter as the observed 626 px source-video block, preserving local-only form behavior.
- Completed `scripts/capture-armory-remainder.sh`; added `scripts/capture-armory-focused.sh` for route asset URLs and corrected menu, feature, FAQ and YEAR controls.
- Decoded the published Framer project and article CMS collections and stored an offline snapshot in `src/cms-content.json`.
- Replaced all project/article detail placeholders with source metrics, media, quotes, body copy, bullets and rich-text content.
- Replaced both policy placeholders with the complete source legal copy and corrected policy geometry.
- Replaced the generic Analysis and Deploy feature states with state-specific reconstructions based on the original component module.
- Completed the route asset manifest: 127 successful records, zero logged failures; every CMS asset referenced by the application is available locally.
- Rebuilt project detail heroes, metric cards and the 75/25 narrative/facts layout from the published route module rather than from visual approximation.
- Rebuilt article detail heroes and their 75% rich-text rail from the published route module and SSR HTML.
- Added `scripts/verify-fidelity-contract.mjs`; `npm run verify` now checks 35 source-derived geometry/typography/markup contracts.
- Removed the runtime Google Fonts import and packaged official Inter Tight Cyrillic/Latin variable subsets locally; Geist Mono remains local for monospace elements and Gasoek One remains local for the reproducible decorative composition.

## Next measurement pass

1. Run Playwright in an environment where macOS permits browser child processes.
2. Capture the clone at 1440×900, 1024×768 and 390×844 with the same video timestamp, scroll positions and interaction states. Compare hero, services, cases, product, all four feature states, FAQ, details and footer.
3. Record source-to-clone differences as measured pixels and timings, correct them iteratively, then repeat the screenshots until no measured discrepancies remain or each exception is documented.

## 23 декабря 2026 года — завершённая правка Hero

- Добавлен локальный fallback-кадр `public/assets/hero-poster.webp`, извлечённый из Hero MP4 на 0,25 секунды. Он отображается в Safari до разрешённого воспроизведения и не требует сетевого запроса к внешнему ресурсу.
- Компонент `Video` теперь явно задаёт `muted`, `defaultMuted`, `playsInline` и `autoplay` только когда секция видима. При `NotAllowedError` он ждёт реальное действие пользователя и повторяет `play()` на `click`, `touchend` или `keydown`. Для видео вне viewport и при `prefers-reduced-motion: reduce` воспроизведение остановлено.
- Изменение проверено в изолированном WebKit. В автоматическом сценарии без действия пользователя первый запуск был отклонён политикой Safari, poster оставался видимым. После доверенного клика видео воспроизводилось. Сам WebKit-тест не менял настройки Safari и не отправлял данные.
- Desktop Hero от 1200 px теперь использует grid с `align-items:end` и `padding-bottom:40px`. Заголовок, подзаголовок и CTA занимают нижнее пространство секции на высоких и низких desktop viewport. Планшетная и мобильная раскладки оставлены на прежних measured breakpoints.
- `npm run verify` прошёл после правки. Сборка, 57 локальных asset references, 35 fidelity contracts и 18 routes завершились успешно. В проверенных Chrome DevTools сессиях ошибок и предупреждений консоли не было.

Ограничение проверки состоит в том, что удалённое управление пользовательским Safari отключено настройкой Safari Developer. Поэтому поведение Safari проверено в отдельном изолированном WebKit с той же WebKit media policy, а не через пользовательское окно Safari.
