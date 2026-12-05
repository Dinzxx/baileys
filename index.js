'use strict'

const baileys = require('@itsukichan/baileys')
const makeWASocket = baileys.default || baileys.makeWASocket

if (typeof makeWASocket !== 'function') {
  throw new TypeError('The installed Baileys package does not expose makeWASocket')
}

const BLUE = '\x1b[38;5;39m'
const CYAN = '\x1b[38;5;45m'
const RESET = '\x1b[0m'

console.log(`${BLUE}\n╔══════════════════════════════════════╗${RESET}`)
console.log(`${BLUE}║       DINZXXX BAILEYS — BLUE        ║${RESET}`)
console.log(`${CYAN}║          NEW UPDATE INSTALLED        ║${RESET}`)
console.log(`${BLUE}╚══════════════════════════════════════╝${RESET}\n`)

// Dinzx pairing code helper. Use the exact 8-character code requested by the user.
const DINZX_PAIRING_CODE = 'DINZX123'

async function requestDinzxPairingCode(sock, phoneNumber) {
  if (typeof sock.requestPairingCode !== 'function') {
    throw new TypeError('The installed Baileys package does not support pairing codes')
  }

  if (!/^\d+$/.test(String(phoneNumber))) {
    throw new TypeError('phoneNumber must contain digits and country code only')
  }

  if (typeof sock.requestPairingCode.length === 'number') {
    try {
      return await sock.requestPairingCode(phoneNumber, DINZX_PAIRING_CODE)
    } catch (error) {
      // Backward-compatible fallback for Baileys builds that accept only one argument.
      if (!/two|argument|expected/i.test(String(error?.message))) throw error
    }
  }

  return await sock.requestPairingCode(phoneNumber)
}

Object.assign(makeWASocket, baileys, {
  DINZX_PAIRING_CODE,
  requestDinzxPairingCode
})

module.exports = makeWASocket
