// Give Mithril a page to draw on, before it is loaded
const { JSDOM, VirtualConsole } = require('jsdom')
const dom = new JSDOM('<!DOCTYPE html><body></body>', { url: 'http://localhost/', pretendToBeVisual: true, virtualConsole: new VirtualConsole() })
global.window = dom.window
global.document = dom.window.document
global.location = dom.window.location
global.File = dom.window.File
global.Blob = dom.window.Blob
global.FormData = dom.window.FormData
global.XMLHttpRequest = dom.window.XMLHttpRequest
global.requestAnimationFrame = dom.window.requestAnimationFrame
// A browser sends errors thrown in a timeout to window's error event
const { setTimeout } = global
global.setTimeout = (fn, ms, ...args) => setTimeout(() => {
  try { fn(...args) } catch (error) { dom.window.dispatchEvent(new dom.window.ErrorEvent('error', { error })) }
}, ms)
require('coffeescript/register')
