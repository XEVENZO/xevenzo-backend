const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, Browsers } = require('@whiskeysockets/baileys');
const pino = require('pino');
const NodeCache = require('node-cache');

const myPhoneNumber = "918078426656";

async function connectToWhatsApp () {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const { version, isLatest } = await fetchLatestBaileysVersion();
    
    console.log(`Using WA v${version.join('.')}, isLatest: ${isLatest}`);
    console.log('Starting Xevenzo Bot with PAIRING CODE Method...');

    const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        auth: state,
        msgRetryCounterCache: new NodeCache(),
        // ബ്രൗസർ സെറ്റിംഗ്സ് 'Mac OS' എന്നതിന് പകരം 'Ubuntu' എന്ന് മാറ്റുന്നു
        browser: Browsers.ubuntu('Chrome'), 
        syncFullHistory: false,
        generateHighQualityLinkPreview: true,
    });

    if (!sock.authState.creds.registered) {
        console.log('സെർവറുമായി കണക്ട് ചെയ്യുന്നു, 5 സെക്കൻഡ് കാത്തിരിക്കുക...');
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(myPhoneNumber);
                console.log('\n=========================================');
                console.log('നിങ്ങളുടെ പെയറിംഗ് കോഡ്: ' + code);
                console.log('=========================================\n');
                console.log('WhatsApp Business -> Linked Devices -> Link with phone number എന്നതിൽ ഈ കോഡ് നൽകുക!');
            } catch (error) {
                console.log('Pairing code error:', error?.message);
            }
        }, 5000);
    }

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            const shouldReconnect = lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) {
                setTimeout(connectToWhatsApp, 5000); 
            } else {
                console.log('Logged out. Please delete auth_info_baileys folder and restart.');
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
