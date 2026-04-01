const fs = require('fs');
const path = require('path');

// Путь к директории установки
const appDir = process.cwd();
const homeDir = process.env.HOME;
const desktopDir = path.join(homeDir, '.local', 'share', 'applications');
const iconPath = path.join(appDir, 'assets', 'ym-icon.png');

// Создаем необходимые директории
fs.mkdirSync(desktopDir, { recursive: true });

// Путь к desktop-файлу
const desktopFilePath = path.join(desktopDir, 'yandex-messenger.desktop');

// Содержимое desktop-файла
const desktopEntry = `
[Desktop Entry]
Name=Yandex Messenger
Comment=Desktop client for Yandex Messenger
Exec=${appDir}/node_modules/.bin/electron ${appDir}
Icon=${iconPath}
Terminal=false
Type=Application
Categories=Network;InstantMessaging;
StartupNotify=true
`;

// Записываем файл desktop-файла
fs.writeFileSync(desktopFilePath, desktopEntry.trim());

console.log(`Desktop entry created at: ${desktopFilePath}`);
