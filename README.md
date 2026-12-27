# МСЦТІ — mscti.com.ua

Статичний сайт HTML/CSS/JavaScript. Без npm, збірки чи серверної частини. Головна сторінка та сім сторінок послуг; кнопки «Детальніше» ведуть на окремі сторінки послуг, кожна з власним hero, повним текстом та контактами. Прямі посилання працюють без JavaScript.

## Публікація на GitHub Pages

1. Завантажити в корінь репозиторію **всі** файли архіву, включно з папками `img/`, `services/`, `CNAME`, `.nojekyll`, `robots.txt` та `sitemap.xml`.
2. У Settings → Pages вибрати потрібну гілку й корінь, вказати Custom domain: `mscti.com.ua`.
3. Налаштувати DNS у реєстратора домену відповідно до актуальної офіційної документації GitHub Pages. Після перевірки домену увімкнути Enforce HTTPS. Не змінювати записи пошти без необхідності.
4. Перевірити, що `https://mscti.com.ua/`, `https://mscti.com.ua/robots.txt`, `https://mscti.com.ua/sitemap.xml` і всі 7 адрес послуг віддають HTTP 200. Перевірити, що альтернативний www-домен і HTTP за потреби перенаправляються на основну HTTPS-адресу.

## Індексація

- Додати домен `mscti.com.ua` як Domain property у Google Search Console, підтвердити через DNS TXT.
- Надіслати sitemap: `https://mscti.com.ua/sitemap.xml`; перевірити головну сторінку та сторінки послуг через URL Inspection і надіслати запит на індексацію.
- Перевірити мобільне відображення, Core Web Vitals (PageSpeed Insights) та структуровані дані після публікації.
- Для ChatGPT Search відкритий OAI-SearchBot. GPTBot (збирання даних для навчання, не пошук) окремо заборонено; це не є перешкодою для ChatGPT Search. Хостинг має дозволяти доступ пошукових роботів. Не потрібні фіктивні відгуки, ключові слова або спеціальна розмітка «для ChatGPT».
- Рейтинг, індексація та поява в AI-відповідях не гарантовані; вони залежать від пошукових систем, доступності, якості контенту та релевантності.
- У майбутньому за підтвердженими відомостями можна додати фактичну адресу, географію обслуговування, графік, профіль Google Business та реальні відгуки. Точну офіційну назву компанії слід звірити з реєстраційними документами.

Документація:
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.openai.com/api/docs/bots
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
