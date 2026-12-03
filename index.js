'use strict'

const baileys = require('@itsukichan/baileys')
const makeWASocket = baileys.default || baileys.makeWASocket

if (typeof makeWASocket !== 'function') {
  throw new TypeError('The installed @itsukichan/baileys package does not expose makeWASocket')
}

const BLUE = '\x1b[38;5;39m'
const CYAN = '\x1b[38;5;45m'
const RESET = '\x1b[0m'

function printDinzxBanner() {
  console.log(`${BLUE}\n╔══════════════════════════════════════╗${RESET}`)
  console.log(`${BLUE}║       DINZXXX BAILEYS — BLUE        ║${RESET}`)
  console.log(`${CYAN}║          NEW UPDATE INSTALLED        ║${RESET}`)
  console.log(`${BLUE}╚══════════════════════════════════════╝${RESET}\n`)
}

printDinzxBanner()

// Keep the familiar default socket export while exposing Baileys' named helpers.
Object.assign(makeWASocket, baileys)
module.exports = makeWASocket
