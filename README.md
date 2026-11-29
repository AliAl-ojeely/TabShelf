<p align="center"><img src="icons/icon128.png" width="80" alt="TabShelf icon"></p>

# TabShelf

Save the open web tabs in the current window, name sessions, search saved links, and restore them later. The warm shelf header is an original local SVG.

احفظ تبويبات نافذة المتصفح الحالية في جلسات مسماة، وابحث عنها واستعدها لاحقًا. واجهة مستوحاة من رف الكتب بألوان كريمية وكحلية.

**v0.1.0 · First GitHub release**

**[Latest release](https://github.com/AliAl-ojeely/TabShelf/releases/latest)**

[Download installation ZIP](https://github.com/AliAl-ojeely/TabShelf/releases/download/v0.1.0/TabShelf-v0.1.0.zip) · [Illustrated installation guide](docs/install/README.md)

## AI development disclosure | الإفصاح عن الذكاء الاصطناعي

**100% AI-generated using ChatGPT Plus** — implementation, initial artwork, tests, and documentation were produced by ChatGPT through user-directed prompts. The project owner directs design choices and performs local acceptance tests before publishing.

**تم توليد الكود والتصميم والاختبارات والتوثيق بالكامل باستخدام ChatGPT Plus**، بناءً على أفكار ومتطلبات وتوجيهات صاحب المشروع، مع المراجعة والتجربة على جهازه قبل النشر.

## Features

- Save all or selected HTTP/HTTPS tabs from the current normal window.
- Restore in the current window or a new one, without automatically closing existing tabs.
- Rename, recolor, edit, add and remove saved links.
- Favorites filter, drag-and-drop and keyboard-accessible move commands.
- Search by session name, saved link or title.
- Export and merge JSON backups.
- English and Arabic with LTR/RTL support.
- Offline operation, no account, no analytics, no CDN.
- Original local artwork and subtle motion with reduced-motion support.

## Interface

<p align="center"><img src="docs/screenshots/popup-en.png" width="340" alt="English popup"> <img src="docs/screenshots/popup-ar.png" width="340" alt="Arabic popup"></p>

Screenshots from the actual popup rendered in Chromium with simulated extension APIs and synthetic example content. First launch is empty.

## Installation | التثبيت

1. Extract the named installation ZIP to a permanent folder. The folder must contain `manifest.json`. For local development select this project folder directly.
2. Open `chrome://extensions`, `brave://extensions` or `edge://extensions`.
3. Enable Developer mode, select **Load unpacked**, and choose the folder.
4. Pin the extension. Keep the same folder for future updates and press Reload after updating.

فك الضغط في مجلد ثابت، ثم افتح صفحة إضافات المتصفح وفعّل وضع المطور، واختر Load unpacked وحدد المجلد الذي يحتوي على manifest.json. ثبّت الأيقونة في الشريط. لا يلزم تثبيت Python أو Node.js لتشغيل الإضافة.

## Privacy | الخصوصية

`tabs` is needed to read tab URLs and titles when saving a session. `storage` stores sessions locally. No host permissions, content scripts, history API, or external network client. Saved links are opened only when explicitly requested. Data is stored in this browser profile, not encrypted by the extension. Backups contain private content; protect them. See [PRIVACY.md](PRIVACY.md).

## Development and verification

```sh
node --test
python scripts/package_release.py
```

The packaging script creates `dist/TabShelf-v0.1.0.zip` and a SHA-256 sidecar. Node tests: 34/34 passed on Windows after the icon update. Chromium UI checks: 22/22, simulated browser APIs. The owner confirmed installation and the updated icon; wider native acceptance remains to be documented. See [test report](docs/TEST_REPORT.md) and [acceptance](docs/ACCEPTANCE.md).

## Limitations

Only HTTP/HTTPS tabs are saved; browser settings, local files, private windows and other unsupported URLs are skipped. Stored URLs and titles may contain private data. Restoration opens saved addresses; it does not recreate login state, forms, scroll position, or native tab groups. Pinned state is best effort for the first tab of a new window. Up to 200 saved sessions and 300 links per session, with a shared local-data limit of about 5 MB. Export backups before uninstalling or clearing extension data.

## Roadmap

Expand native Chrome/Brave/Edge compatibility checks and improve usability based on feedback. The initial GitHub release and illustrated guide are provided here.
