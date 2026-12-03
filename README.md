# Dinzx-bail

Dinzx-bail is a lightweight package wrapper around [Itsukichann/Baileys](https://github.com/Itsukichann/Baileys). It exposes the upstream socket API and helpers under the `dinzx-bail` package name.

## Requirements

- Node.js 20 or newer
- A WhatsApp account that you are authorized to connect

## Install from GitHub

```bash
npm install github:Rawrom/Dinzx-bail
```

After installation, loading the package prints a blue Dinzxxx Baileys banner:

```js
require('dinzx-bail')
```

## Quick start

```js
const makeWASocket = require('dinzx-bail')
const { useMultiFileAuthState, DisconnectReason } = makeWASocket

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_info')
  const sock = makeWASocket({ auth: state, printQRInTerminal: true })

  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
    if (connection === 'open') console.log('WhatsApp connected')
    if (connection === 'close') {
      const loggedOut = lastDisconnect?.error?.output?.statusCode === DisconnectReason.loggedOut
      if (!loggedOut) start()
    }
  })

  sock.ev.on('messages.upsert', async ({ messages }) => {
    for (const message of messages) {
      if (!message.key.fromMe && message.message) {
        await sock.sendMessage(message.key.remoteJid, { text: 'Halo dari Dinzx-bail!' })
      }
    }
  })
}

start().catch(console.error)
```

Keep `auth_info` private; it contains credentials that can access your WhatsApp account.

## Pairing code

```js
const makeWASocket = require('dinzx-bail')
const { useMultiFileAuthState } = makeWASocket

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_info')
  const sock = makeWASocket({ auth: state, printQRInTerminal: false })

  sock.ev.on('creds.update', saveCreds)

  if (!state.creds.registered) {
    const code = await sock.requestPairingCode('6281234567890')
    console.log('Pairing code:', code)
  }
}

start().catch(console.error)
```

## Upstream attribution

Dinzx-bail forwards the API from `@itsukichan/baileys`. Use at your own discretion and do not use WhatsApp automation to spam or violate WhatsApp's Terms of Service.
