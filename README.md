# Dinzx-bail

Dinzx-bail is a blue-themed wrapper for Baileys WhatsApp Web API usage.

## Install

```bash
npm install github:Dinzxx/Dinzx-bail
```

## Custom pairing code

```js
const makeWASocket = require('dinzx-bail')
const { useMultiFileAuthState, requestDinzxPairingCode } = makeWASocket

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_info')
  const sock = makeWASocket({ auth: state, printQRInTerminal: false })

  sock.ev.on('creds.update', saveCreds)

  if (!state.creds.registered) {
    const code = await requestDinzxPairingCode(sock, '6281234567890')
    console.log('Pairing code:', code)
  }
}

start().catch(console.error)
```

The requested Dinzx default pairing code is `DINZX123`. Custom pairing support depends on the installed Baileys socket implementation; this wrapper exposes it as `DINZX123` and preserves the upstream method.

## WAProto

```js
const makeWASocket = require('dinzx-bail')
const proto = require('dinzx-bail/WAProto')

console.log(typeof proto.Message)
console.log(typeof makeWASocket.proto.Message)
```

Keep `auth_info` private; it contains WhatsApp credentials.
