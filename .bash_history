termux-wake-lock
pkg update && pkg upgrade -y
termux-setup-storage
pkg install nmap python git curl
nmap -sn 192.168.1.0/24
ip route
pkg install iproute2
ip route
ping -c 3 -b 10.92.8.255
cat /proc/net/arp
nmap -sn 10.92.8.0/24
ping -c 2 10.92.8.107
nmap -p- -T4 10.92.8.107
nmap -Pn -T4 -p 22,135,139,445,3389,5900,8080,8443 <ലാപ്പിന്റെ-IP>
nmap -Pn -T4 -p 22,135,139,445,3389,5900,8080,8443 -IP>
nmap -Pn -T4 -p 22,135,139,445,3389,5900,8080,8443
nmap -Pn -T4 -p 445,3389,22,5900,139,135 10.92.8.0/24
npm install whatsapp-web.js qrcode-terminal
pkg install nodejs
npm -v
npm install whatsapp-web.js qrcode-terminal
rm -rf node_modules package-lock.json
npm install @whiskeysockets/baileys pino qrcode-terminal
rm -rf auth_info_baileys
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, Browsers } = require('@whiskeysockets/baileys');
const pino = require('pino');
async function connectToWhatsApp () {
}
connectToWhatsApp();
rm -rf auth_info_baileys
rm index.html
nano index.html
nano whatsapp_bot.js
node whatsapp_bot.js
rm whatsapp_bot.js
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
async function connectToWhatsApp () {
}
connectToWhatsApp();
nano whatsapp_bot.js
node whatsapp_bot.js
m -rf auth_info_baileys
nano whatsapp_bot.js
rm whatsapp_bot.js
npm -v
nano index.html
node whatsapp_bot.js
nano index.html
node whatsapp_bot.js
nano whatsapp_bot.js
node whatsapp_bot.js
nano whatsapp_bot.js
node whatsapp_bot.js
rm -rf auth_info_baileys whatsapp_bot.js
cat > whatsapp_bot.js << 'EOF'
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
const NodeCache = require('node-cache');

const msgRetryCounterCache = new NodeCache();

async function connectToWhatsApp () {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    
    console.log('Fetching latest WhatsApp version...');
    const { version, isLatest } = await fetchLatestBaileysVersion();
    console.log(`Using WA v${version.join('.')}, isLatest: ${isLatest}`);
    console.log('Starting Xevenzo Bot (QR Code Method)...');

    const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: true,
        auth: state,
        msgRetryCounterCache,
        generateHighQualityLinkPreview: true,
        browser: ['Xevenzo Bot', 'Chrome', '111.0.5563.147'],
        syncFullHistory: false
    });

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            console.log('\nScan this QR Code from your WhatsApp Business App:');
        }

        if (connection === 'close') {
            const shouldReconnect = lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('Connection closed. Reason:', lastDisconnect.error?.message);
            
            if (shouldReconnect) {
                console.log('Reconnecting in 5 seconds...');
                setTimeout(connectToWhatsApp, 5000); 
            } else {
                console.log('Logged out. Please restart the bot.');
            }
        } else if (connection === 'open') {
            console.log('\n✅ Xevenzo WhatsApp Business Bot connected successfully!');
        }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        
        if (!msg.message || msg.key.fromMe) return;

        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
        const sender = msg.key.remoteJid;
        
        if (text.toLowerCase() === 'hi' || text.toLowerCase() === 'hello') {
            await sock.sendMessage(sender, { text: 'Hello! Welcome to Xevenzo. Are you interested in seeing the latest gadgets and home decor?' });
        }
    });
}

connectToWhatsApp();
EOF

node whatsapp_bot.js
rm -rf auth_info_baileys
npm install qrcode-terminal
cat > whatsapp_bot.js << 'EOF'
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
const NodeCache = require('node-cache');
const qrcode = require('qrcode-terminal');

const msgRetryCounterCache = new NodeCache();

async function connectToWhatsApp () {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    
    const { version } = await fetchLatestBaileysVersion();
    console.log('Starting Xevenzo Bot (Manual QR)...');

    const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false, 
        auth: state,
        msgRetryCounterCache,
        browser: ['Xevenzo Bot', 'Chrome', '111.0.5563.147'],
        syncFullHistory: false
    });

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            console.log('\n=========================================');
            console.log('താഴെ കാണുന്ന QR കോഡ് വാട്സ്ആപ്പ് ബിസിനസ്സിൽ സ്കാൻ ചെയ്യുക:');
            console.log('=========================================\n');
            qrcode.generate(qr, { small: true });
        }

        if (connection === 'close') {
            const shouldReconnect = lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) {
                setTimeout(connectToWhatsApp, 5000); 
            } else {
                console.log('Logged out. Please restart the bot.');
            }
        } else if (connection === 'open') {
            console.log('\n✅ Xevenzo WhatsApp Business Bot connected successfully!');
        }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        
        if (!msg.message || msg.key.fromMe) return;

        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
        const sender = msg.key.remoteJid;
        
        if (text.toLowerCase() === 'hi' || text.toLowerCase() === 'hello') {
            await sock.sendMessage(sender, { text: 'Hello! Welcome to Xevenzo. Are you interested in seeing the latest gadgets and home decor?' });
        }
    });
}

connectToWhatsApp();
EOF

node whatsapp_bot.js
pkg update && pkg upgrade
pkg install termux-api
termux-battery-status
mkdir xevenzo-bot
cd xevenzo-bot
npm init -y
npm install @whiskeysockets/baileys pino
nano index.js
node index.js
​rm -rf auth_info_baileys
​2. rm index.js
nano index.js
node index.js
rm -rf auth_info_baileys
rm index.js
nano index.js
node index.js
rm -rf auth_info_baileys
nano index.js
rm -rf auth_info_baileys
nano index.js
rm -rf index.js auth_info_baileys
nano index.js
node index.js
rm -rf auth_info_baileys
nano index.js
rm -rf index.js auth_info_baileys
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const pino = require('pino');
async function startBot() {
}
startBot();
rm -rf index.js auth_info_baileys
nano index.js
node index.js
