# TabShelf v0.1.0

First GitHub release. Includes the refreshed navy browser-window icon and versioned toolbar icon paths at five sizes.

الإصدار الأول على GitHub، بالأيقونة النهائية المعتمدة.

## Features | المميزات

- Save all or selected HTTP/HTTPS tabs from the current normal window.
- Restore in the current window or a new one, without automatically closing existing tabs.
- Rename, recolor, edit, add and remove saved links.
- Favorites filter, drag-and-drop and keyboard-accessible move commands.
- Search by session name, saved link or title.
- Export and merge JSON backups.

- Arabic and English, local storage, no account or external uploads.
- 34/34 Node tests passed on Windows after the icon update. 22/22 Chromium UI checks passed using simulated browser APIs. The owner confirmed the installed icons; wider native acceptance is not claimed.

**100% AI-generated using ChatGPT Plus.** The owner supplied the ideas, prompts, design direction, feedback, hands-on testing and publication decisions.

**تم بناء هذه الإضافة بالكامل بواسطة الذكاء الاصطناعي باستخدام ChatGPT Plus**، ودور صاحب المشروع هو الفكرة والتوجيه والمراجعة والاختبار والنشر.

## Download | التحميل

[TabShelf-v0.1.0.zip](https://github.com/AliAl-ojeely/TabShelf/releases/download/v0.1.0/TabShelf-v0.1.0.zip) — installation ZIP / حزمة التثبيت

[SHA-256 checksum](https://github.com/AliAl-ojeely/TabShelf/releases/download/v0.1.0/TabShelf-v0.1.0.zip.sha256)

## Installation | طريقة التثبيت

No Git, Python, Node.js or store developer account is required for manual installation.
لا تحتاج إلى أدوات برمجية أو حساب مطوّر لتثبيت الإضافة يدويًا.

| Step | Illustrated preview |
| :--- | :---: |
| **01 — Download**<br>Download [`TabShelf-v0.1.0.zip`](https://github.com/AliAl-ojeely/TabShelf/releases/download/v0.1.0/TabShelf-v0.1.0.zip) from Assets, not the automatic Source code archives.<br><br>حمّل حزمة التثبيت من قسم Assets، وليس أرشيف Source code. | <img src="https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/docs/install/01-download.png?raw=true" width="380" alt="01 — Download" /> |
| **02 — Extract**<br>Extract the ZIP to a permanent folder containing `manifest.json` directly. Keep the folder.<br><br>فك الضغط في مجلد ثابت يحتوي مباشرة على manifest.json، واحتفظ به. | <img src="https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/docs/install/02-extract.png?raw=true" width="380" alt="02 — Extract" /> |
| **03 — Install**<br>Open `chrome://extensions`, `brave://extensions` or `edge://extensions`. Enable Developer mode, choose **Load unpacked**, then select that folder.<br><br>افتح صفحة الإضافات، وفعّل وضع المطوّر، ثم اختر Load unpacked وحدد المجلد. | <img src="https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/docs/install/03-install.png?raw=true" width="380" alt="03 — Install" /> |
| **04 — Pin & use**<br>Open the Extensions menu, pin TabShelf, then click its icon. Save your current session.<br><br>ثبّت الأيقونة في شريط المتصفح، ثم افتح الإضافة واحفظ أول جلسة. | <img src="https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/docs/install/04-pin.png?raw=true" width="380" alt="04 — Pin & use" /> |

> Simplified illustrations, not screenshots of GitHub or the browser. Menus may vary.
> الصور رسومات توضيحية مبسطة؛ قد تختلف القوائم حسب المتصفح.

### Updating | التحديث

Export a JSON backup first. Keep the same installed folder, replace its files with the new ZIP and click Reload. Do not uninstall just to update; uninstalling can remove stored data.

صدّر نسخة احتياطية بصيغة JSON، وحافظ على مسار المجلد نفسه، ثم حدّث الملفات واضغط Reload. لا تحذف الإضافة لمجرد تحديثها.

## Limitations | حدود الإصدار

Saved sessions contain web addresses and titles, not login state or page contents. Private and unsupported tabs are excluded. Backups are not encrypted. See [README](https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/README.md), [privacy](https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/PRIVACY.md), and [test report](https://github.com/AliAl-ojeely/TabShelf/blob/v0.1.0/docs/TEST_REPORT.md).
