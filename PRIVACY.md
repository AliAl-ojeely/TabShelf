# Privacy | الخصوصية

TabShelf does not collect analytics or send data to a project server. `tabs` is needed to read tab URLs and titles when saving a session. `storage` stores sessions locally. No host permissions, content scripts, history API, or external network client. Saved links are opened only when explicitly requested.

The extension stores your session names, URLs, titles, pinned state, favorites, order and language preference in `chrome.storage.local` on your browser profile. It does not use sync storage. Data and exported JSON files are not encrypted by the extension. Protect them; do not store passwords or secrets. The user initiates all imports and exports. Import validates data and merges it; conflicting entries get new IDs rather than overwriting existing entries. Uninstalling or clearing extension data can remove saved information. Private/incognito windows are not supported. Saved URLs are opened through normal browser navigation only on user request; those sites may collect their normal network information.

البيانات تُحفظ محليًا في ملف المتصفح، ولا يوجد تتبع أو خادم للمشروع أو مزامنة سحابية. لا تُشفّر الإضافة هذه البيانات أو ملفات النسخ الاحتياطي؛ احتفظ بها بأمان. قد تُحذف البيانات عند إزالة الإضافة أو مسح بياناتها.
