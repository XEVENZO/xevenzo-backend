const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');

async function startXevenzoBot() {
    // സെഷൻ ഡാറ്റ സേവ് ചെയ്യാനുള്ള ഫോൾഡർ
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    
    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: false, // QR കോഡ് ഒഴിവാക്കുന്നു
        logger: pino({ level: 'silent' }), // അനാവശ്യ ലോഗുകൾ ഒഴിവാക്കാൻ
        browser: ["Ubuntu", "Chrome", "20.0.04"]
    });

    // പെയറിങ് കോഡ് ജനറേറ്റ് ചെയ്യാനുള്ള ഭാഗം
    if (!sock.authState.creds.registered) {
        setTimeout(async () => {
            const phoneNumber = "918078426656";
            try {
                const code = await sock.requestPairingCode(phoneNumber);
                console.log(`\nനിങ്ങളുടെ പെയറിങ് കോഡ് ഇതാ: ${code}\n`);
            } catch (error) {
                console.log("കോഡ് ജനറേറ്റ് ചെയ്യുന്നതിൽ പ്രശ്നം:", error.message);
            }
        }, 3000); // കണക്ഷൻ സെറ്റ് ആകാൻ 3 സെക്കൻഡ് കാത്തിരിക്കുന്നു
    }

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if(connection === 'close') {
            console.log('കണക്ഷൻ നഷ്ടപ്പെട്ടു. വീണ്ടും കണക്ട് ചെയ്യുന്നു...');
            startXevenzoBot();
        } else if(connection === 'open') {
            console.log('✅ വാട്സ്ആപ്പ് വിജയകരമായി കണക്ട് ആയിരിക്കുന്നു! ബോട്ട് ആക്ടീവ് ആണ്.');
        }
    });

    // ആരെങ്കിലും മെസ്സേജ് അയച്ചാൽ ഓട്ടോമാറ്റിക് ആയി റിപ്ലൈ കൊടുക്കാൻ
    sock.ev.on('messages.upsert', async m => {
        if(m.type === 'notify') {
            const msg = m.messages[0];
            if(!msg.key.fromMe && msg.message) {
                const senderNumber = msg.key.remoteJid;
                await sock.sendMessage(senderNumber, { text: 'Welcome to Xevenzo! നിങ്ങളുടെ മെസ്സേജ് ലഭിച്ചു. ഞങ്ങൾ ഉടനെ മറുപടി നൽകുന്നതാണ്.' });
            }
        }
    });
}

startXevenzoBot();

