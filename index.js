'use strict'

const baileys = require('@itsukichan/baileys')
const makeWASocket = baileys.default || baileys.makeWASocket

if (typeof makeWASocket !== 'function') {
  throw new TypeError('The installed @itsukichan/baileys package does not expose makeWASocket')
}

// Keep the familiar default socket export while exposing Baileys' named helpers.
Object.assign(makeWASocket, baileys)
module.exports = makeWASocket
