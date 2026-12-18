import { JSDOM } from 'jsdom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db = JSON.parse(fs.readFileSync('db.json'))
const { window: w } = new JSDOM('<div id="root"></div>', {
  url: 'http://localhost/payment',
  pretendToBeVisual: true,
})
globalThis.window = w
for (const key of [
  'document',
  'history',
  'location',
  'localStorage',
  'Element',
  'HTMLElement',
  'SVGElement',
  'MutationObserver',
  'CustomEvent',
  'Event',
  'FormData',
  'getComputedStyle',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'Node',
  'HTMLInputElement',
])
  globalThis[key] = w[key]
w.scrollTo = () => {}
globalThis.matchMedia = w.matchMedia = () => ({
  matches: true,
  addListener() {},
  addEventListener() {},
})
w.HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
w.HTMLDialogElement.prototype.close = function () {
  this.open = false
}
globalThis.IntersectionObserver = w.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.XMLHttpRequest = undefined
let failOrder = true
globalThis.fetch = async (req) => {
  let key = new URL(req.url).pathname.slice(1)
  assert.ok(key in db)
  if (key === 'orders' && req.method === 'POST' && failOrder) {
    failOrder = false
    return new Response('', { status: 500 })
  }
  let result = db[key]
  if (req.method === 'POST') {
    result = { ...(await req.json()), id: 'test' }
    db[key].push(result)
  }
  return Response.json(structuredClone(result))
}
const wait = () => new Promise((r) => setTimeout(r, 100))
const el = (s) => {
  const node = document.querySelector(s)
  assert.ok(node, s)
  return node
}
const click = async (s) => {
  el(s).click()
  await wait()
}
const change = async (s, v) => {
  let node = el(s)
  Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(node),
    'value'
  ).set.call(node, v)
  node.dispatchEvent(
    new Event(node.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })
  )
  await wait()
}
const contains = (text) =>
  assert.ok(document.body.textContent.includes(text), text)
const assets = process.cwd() + '/dist/assets/'
await import(
  assets + fs.readdirSync(assets).find((f) => /^index-.*js$/.test(f))
)
await wait()
assert.equal(location.pathname, '/payment')
async function visit(path) {
  history.pushState(null, '', path)
  w.dispatchEvent(new w.PopStateEvent('popstate'))
  await wait()
}
for (const path of ['/', '/shop', '/about', '/contact', '/payment']) {
  await visit(path)
  assert.equal(location.pathname, path)
  assert.equal(document.querySelectorAll('header').length, 1)
  assert.equal(document.querySelectorAll('#siteMenu').length, 1)
  assert.equal(el('#siteMenu .active').getAttribute('href'), path)
}
for (const path of ['/login', '/register', '/forgot-password']) {
  await visit(path)
  assert.equal(location.pathname, '/')
  assert.equal(document.querySelector('#password'), null)
}
const originalHeader = el('header')
for (const path of ['/about','/payment','/contact','/payment','/about','/shop','/']) {
  await click('#siteMenu a[href="' + path + '"]')
  assert.equal(document.querySelectorAll('header').length, 1)
  assert.ok(el('header') === originalHeader)
  assert.equal(el('#siteMenu .active').getAttribute('href'), path)
}
contains('Tabiiy')
await click('.hamb')
el('#siteMenu.expanded')
await click('#siteMenu a[href="/about"]')
assert.equal(el('.hamb').getAttribute('aria-expanded'), 'false')
await click('.mobileBar a[href="/shop"]')
assert.equal(location.pathname, '/shop')
await click('.mobileCart')
el('dialog.drawerPanel')
await click('dialog .cross')
await click('.mobileBar a[href="/contact"]')
assert.equal(location.pathname, '/contact')
await click('.mobileBar a[href="/"]')
await click('[data-benefit="select"]')
const choices = [...document.querySelectorAll('dialog a[href*="?id="]')]
const fresh = db.products
  .filter((p) => p.stock && p.category === 'fresh')
  .sort((a, b) => a.price - b.price)
assert.deepEqual(
  choices.map((a) => a.search),
  fresh.map((p) => '?id=' + p.id)
)
await click('dialog a[href*="?id="]')
assert.equal(location.pathname, '/shop')
el('dialog select')
await click('dialog .cross')
await visit('/')
await click('[data-benefit="delivery"]')
contains('15,000 UZS')
await change('dialog select', 'region')
contains('30,000 UZS')
assert.equal(el('dialog a').pathname, '/shop')
await click('dialog .cross')
await click('[data-benefit="pack"]')
el('dialog img')
assert.equal(document.querySelectorAll('dialog li').length, 3)
await click('dialog .cross')
assert.equal(document.querySelector('dialog'), null)
await click('[data-benefit="pack"]')
await click('dialog a')
assert.equal(location.pathname, '/shop')
await visit('/')
let scrolledTo
w.HTMLElement.prototype.scrollIntoView = function () {
  scrolledTo = this.id
}
await click('.benefits a')
assert.equal(location.pathname + location.hash, '/payment#methods')
assert.equal(scrolledTo, 'methods')
assert.equal(document.querySelectorAll('#methods button').length, 6)
await click('#methods button')
el('.paymentDetails')
await visit('/')
await click('.aiLaunch')
await click('.aiWelcome button')
contains('35,000 UZS')
await change('.aiForm input', '2 kg Albion qancha?')
await click('.aiForm button')
contains('110,000 UZS')
await click('.aiBody button:last-child')
await change('.tools select', 'ru')
contains('Главная')
await change('.tools select', 'en')
await click('[aria-label="Theme"]')
assert.equal(document.documentElement.dataset.theme, 'dark')
await click('nav a[href="/shop"]')
assert.equal(document.querySelectorAll('.product').length, 10)
await change('.filters select', 'gift')
assert.equal(document.querySelectorAll('.product').length, 2)
assert.equal(document.querySelectorAll('.product select').length, 0)
await change('.filters select:last-of-type', 'high')
assert.equal(el('.product h3').textContent, 'Strawberry Gift Box')
await change('input[type=range]', '95000')
assert.equal(document.querySelectorAll('.product').length, 1)
await click('.filters button')
await click('.heart')
await click('[aria-label="Favorites"]')
assert.equal(document.querySelectorAll('.product').length, 1)
await click('nav a[href="/shop"]')
await click('.productPic button')
await click('dialog .cross')
await change('.search input', 'Albion')
assert.equal(document.querySelectorAll('.product').length, 1)
await change('.product select', '0.5')
await click('.qty button:last-child')
await click('.actions button')
contains('55,000 UZS')
await click('dialog .qty button:last-child')
contains('82,500 UZS')
await click('dialog .cross')
await visit('/')
await click('[data-benefit="delivery"]')
assert.ok(el('dialog').textContent.includes('112,500 UZS'))
await click('dialog a')
assert.equal(el('form select').value, 'region')
await change('form select', 'city')
for (const [k, v] of Object.entries({
  name: 'Test Person',
  phone: '123456789',
  address: 'Test Road',
}))
  await change('[name=' + k + ']', v)
assert.equal(document.querySelector('.paymentDetails'), null)
for (const i of [6, 2, 3, 4, 5, 1]) {
  const selector = '.methods button:nth-child(' + i + ')'
  await click(selector)
  assert.equal(el(selector).getAttribute('aria-pressed'), 'true')
  assert.equal(el('.paymentDetails strong').textContent, '4455 9900 7777 6666')
  assert.ok(
    el('.paymentDetails').textContent.includes(el(selector).textContent)
  )
}
assert.ok(!JSON.stringify(localStorage).includes('4455990077776666'))
await click('form .pill')
contains('Order could not be saved')
assert.equal(db.orders.length, 0)
await click('form .pill')
contains('Demo order received')
assert.equal(db.orders[0].total, 97500)
assert.ok(!JSON.stringify(db.orders).includes('4455990077776666'))
assert.deepEqual(JSON.parse(localStorage['cart:guest']), [])
await click('nav a[href="/shop"]')
await click('.actions button')
await click('dialog [aria-label="Remove"]')
assert.deepEqual(JSON.parse(localStorage['cart:guest']), [])
await click('dialog .cross')
await click('.actions button')
await click('dialog .link')
assert.deepEqual(JSON.parse(localStorage['cart:guest']), [])
await click('dialog .cross')
await click('.actions button:last-child')
assert.equal(location.pathname, '/payment')
await click('nav a[href="/about"]')
contains('From blossom')
await click('nav a[href="/contact"]')
for (const lang of ['uz', 'ru', 'en']) {
  await change('.tools select', lang)
  contains('05:00–19:00')
  assert.equal(
    el('a[href="https://t.me/Ravshanov_0001"]').textContent,
    '@Ravshanov_0001'
  )
}
if (process.env.TEST_CONTACTS) {
  let copied
  Object.defineProperty(globalThis.navigator, 'clipboard', {
    value: {
      writeText: async (value) => {
        copied = value
      },
    },
    configurable: true,
  })
  for (const number of process.env.TEST_CONTACTS.split(',')) {
    const link = 'a[href="tel:' + number.replaceAll(' ', '') + '"]'
    assert.equal(el(link).textContent, number)
    await click(link + ' + button')
    assert.equal(copied, number)
  }
  console.log('Contact links and copy buttons passed')
}
await click('form .pill')
assert.equal(db.messages.length, 0)
for (const [k, v] of Object.entries({
  name: 'Test Person',
  phone: '123456789',
  message: 'Test text',
}))
  await change('[name=' + k + ']', v)
await click('form .pill')
assert.equal(db.messages.length, 1)
console.log('Smoke tests passed')
w.close()
