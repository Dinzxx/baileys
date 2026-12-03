# Dinzx-bail

Dinzx-bail is a lightweight package wrapper around [Itsukichann/Baileys](https://github.com/Itsukichann/Baileys). It exposes the upstream socket API and helpers under the `dinzx-bail` package name; the WhatsApp protocol implementation itself is provided by the upstream project.

## Requirements

- Node.js 20 or newer
- A WhatsApp account that you are authorized to connect

## Install

```sh
npm install github:Rawrom/Dinzx-bail
```

## Quick start

```js
const makeWASocket = require('dinzx-bail')
const { useMultiFileAuthState } = makeWASocket

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_info')
  const sock = makeWASocket({ auth: state, printQRInTerminal: true })

  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
    if (connection === 'open') console.log('WhatsApp connected')
    if (connection === 'close') {
      console.log('Connection closed:', lastDisconnect?.error)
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

Scan the QR code shown in your terminal with WhatsApp. Keep `auth_info` private: it contains credentials that can access your account. Never commit it or share it.

## Access WAProto

Dinzx-bail exposes the generated protocol definitions bundled by its Baileys dependency. The socket package also exposes `proto` as a named helper:

```js
const makeWASocket = require('dinzx-bail')
const proto = require('dinzx-bail/WAProto')

// Example: inspect a generated message type
console.log(typeof proto.WebMessageInfo)
console.log(typeof makeWASocket.proto.WebMessageInfo)
```

This is the upstream WAProto schema/runtime, not a complete guarantee that every new WhatsApp message type is parsed, decoded, or sendable. Supporting a newly introduced message may also require updating the `.proto` schema and generated files, plus Baileys' message encode/decode and send/receive logic. Those changes should be made in a maintained Baileys source fork and then consumed here; changing only this re-export will not add message support.

## Upstream API and attribution

Dinzx-bail forwards the API and helpers from `@itsukichan/baileys`. See the [upstream README](https://github.com/Itsukichann/Baileys) for configuration, events, and supported message types. The upstream project is MIT-licensed; see its [license](https://github.com/Itsukichann/Baileys/blob/master/LICENSE).

This project is independent and is not affiliated with or endorsed by WhatsApp. Use it responsibly, respect WhatsApp's terms, and do not use it to spam or contact people without permission.
