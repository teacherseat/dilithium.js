{ test, before, after, beforeEach, afterEach } = require 'node:test'
assert = require 'node:assert/strict'
http   = require 'node:http'
{ m, mount, redraw, View, Component, Popup, ApiBase, Attribute, InputText, Textarea, $broadcast } = require '../build/index.js'

# Screens are written the way the apps write them: a class that extends View,
# Component or Popup, with events and expects on the class.
root = null
logged = []
thrown = []
server = null
host = null
console_error = console.error

on_error = (ev)-> thrown.push ev.error
settle = -> new Promise (resolve)-> setTimeout resolve, 20

class Api extends ApiBase
  host: -> host
  resources:
    things: true
    broken: true

before ->
  window.addEventListener 'error', on_error
  server = http.createServer (req,res)->
    res.setHeader 'Access-Control-Allow-Origin', '*'
    res.setHeader 'Access-Control-Allow-Headers', '*'
    if req.url.startsWith '/broken'
      res.statusCode = 500
      res.end '<h1>Oops</h1>'
    else
      res.end JSON.stringify([{id: 1}])
  await new Promise (resolve)-> server.listen 0, '127.0.0.1', resolve
  host = "http://127.0.0.1:#{server.address().port}"
after ->
  server.close()
  window.close()
beforeEach ->
  logged = []
  thrown = []
  console.error = (args...)-> logged.push args.join(' ')
  root = document.body.appendChild document.createElement('div')
afterEach ->
  mount root, null
  root.remove()
  console.error = console_error

test 'a view stops listening once it is left', ->
  hits = 0
  class Things extends View
    events:
      'things/index': 'success'
    success:(data)=>
      hits += 1 if data
      super(data)
    render:=> m 'p'
  for i in [1..5]
    mount root, Things
    mount root, null
  hits = 0
  $broadcast 'things/index', []
  assert.equal hits, 0
  mount root, Things
  hits = 0
  $broadcast 'things/index', []
  assert.equal hits, 1

test 'leaving a view clears the location from the body', ->
  class ThingsIndex extends View
    body: { view: 'things' }
    render:=> m 'p'
  mount root, ThingsIndex
  assert.equal document.body.getAttribute('location'), 'things_index'
  assert.equal document.body.getAttribute('view'), 'things'
  mount root, null
  assert.equal document.body.hasAttribute('location'), false
  assert.equal document.body.hasAttribute('view'), false

test 'components and popups stop listening once they are removed', ->
  hits = 0
  class Row extends Component
    events:
      'row/ping': 'ping'
    ping:=> hits += 1
    render:=> m 'p'
  class Confirm extends Popup
    handle: 'confirm'
    reindex:=> hits += 1
    render:=> m 'i'
  mount root, view: -> [m(Row), m(Confirm)]
  $broadcast 'row/ping'
  $broadcast 'confirm#pop', {}
  redraw.sync()
  assert.equal hits, 2
  assert.ok root.querySelector('.popup_wrap.confirm .popup')
  mount root, null
  $broadcast 'row/ping'
  $broadcast 'confirm#pop', {}
  assert.equal hits, 2

test 'an event that names a missing method is logged and the view still works', ->
  class Things extends View
    events:
      'things/index': 'succes'
      'things/show' : 'success'
    render:=> m 'p', @model.name
  mount root, Things
  assert.equal logged.length, 1
  assert.match logged[0], /Things.*things\/index.*succes/
  $broadcast 'things/index', {}
  $broadcast 'things/show', { name: 'ok' }
  redraw.sync()
  assert.equal root.textContent, 'ok'

test 'an error in a handler is thrown as itself and other handlers still run', ->
  seen = []
  class Things extends View
    events:
      'things/index'    : 'broken'
      'things/index#err': 'err'
    broken:=> throw new TypeError('bug in my handler')
    err:(err)=> seen.push err
    render:=> m 'p', m(Count)
  class Count extends Component
    events:
      'things/index': 'count'
    count:(data)=> seen.push data.length
    render:=> m 'i'
  mount root, Things
  result = await new Api().things.index()
  await settle()
  assert.deepEqual seen, [1]
  assert.deepEqual result, [{id: 1}]
  assert.deepEqual thrown.map(String), ['TypeError: bug in my handler']

test 'an error in a success callback is thrown as itself', ->
  errors = []
  await new Api().things.index {},
    success: -> throw new TypeError('bug in my callback')
    error: (err)-> errors.push err
  await settle()
  assert.deepEqual errors, []
  assert.deepEqual thrown.map(String), ['TypeError: bug in my callback']

test 'a reply that is not JSON is still a 502', ->
  errors = []
  result = await new Api().broken.index {}, error: (err)-> errors.push err.code
  await settle()
  assert.equal result, 'api_error'
  assert.deepEqual errors, ['502']
  assert.deepEqual thrown, []

test 'a missing attribute says which component and attribute', ->
  class Header extends Component
    expects:
      user: true
    render:=> m 'p'
  assert.throws (-> mount root, view: -> m Header), (err)->
    assert.ok err instanceof Error
    assert.match err.message, /Header.*user/
    assert.equal err.attribute, 'user'
    true

test 'a component without a render function says which one', ->
  class Empty extends Component
  assert.throws (-> mount root, view: -> m Empty), /Empty.*render/

for name, field of { InputText, Textarea }
  do (name, field)->
    test "#{name} keeps what is being typed when the page redraws", ->
      attribute = new Attribute()
      attribute.value 'saved'
      mount root, view: -> m field, attribute: attribute, handle: 'name'
      input = root.querySelector 'input, textarea'
      input.value = 'saved and more'
      input.dispatchEvent new window.InputEvent('input', bubbles: true)
      redraw.sync()
      assert.equal input.value, 'saved and more'
      assert.equal attribute.value(), 'saved and more'
