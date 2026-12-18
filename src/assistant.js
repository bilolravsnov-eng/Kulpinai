import {deliveryFees} from './delivery'
import { money } from './api'

const examples = {
  cheap: 'eng arzon|arzonroq|самая дешевая|недорогая|cheapest|which strawberry is cheapest|lowest price',
  gift: 'sovg‘a|sovga|подарок|подарочный|gift|present',
  delivery:
    'yetkazib berish|yetkazish|dostavka|доставка|доставки|delivery|shipping',
  hours:
    'ish vaqti|nechigacha|soat nechida|часы работы|открыты|hours|open|close',
  cart: 'savat|savatim|корзина|корзине|cart|basket',
  contact: 'aloqa|telefon|telegram|контакты|телефон|contact|phone',
  pay: 'tolov|to‘lash|payme|click|оплата|оплатить|payment|pay',
  storage: 'saqlash|хранить|storage|store berries',
  greeting: 'salom|assalomu alaykum|привет|здравствуйте|hello|hi|hey',
  prices:
    'narx|qancha|necha pul|qulupnay|клубника|цена|сколько|price|cost|strawberry',
}
const clean = (s) =>
  s
    .toLowerCase()
    .replace(/[‘’ʻʼ'`]/g, '')
    .replace(/[^\p{L}\d]+/gu, ' ')
    .trim()

// Rank short multilingual examples by character n-gram similarity.
function grams(text) {
  const terms = new Set()
  for (const word of text.split(' ')) {
    const s = ' ' + word + ' '
    for (let i = 0; i < s.length - 2; i++) terms.add(s.slice(i, i + 3))
  }
  return terms
}
function similarity(a, b) {
  let hits = 0
  for (const g of a) if (b.has(g)) hits++
  return hits / Math.sqrt(a.size * b.size || 1)
}
const samples = Object.entries(examples).flatMap(([intent, strings]) =>
  strings.split('|').map((s) => [intent, grams(clean(s))])
)
export function answer(question, { products, language, t, total }) {
  const q = clean(question)
  const tokens = grams(q)
  const ranked = samples
    .map(([intent, set]) => [intent, similarity(set, tokens)])
    .sort((a, b) => b[1] - a[1])
  const [kind, score] = ranked.find(([intent, value]) => intent !== "prices" && value > 0.46) ?? ranked[0]
  const available = products
    .filter((p) => p.stock)
    .sort((a, b) => a.price - b.price)
  const match = products.find((p) =>
    Object.values(p.name).some((name) =>
      clean(name)
        .split(' ')
        .some(
          (word) =>
            ![
              'qulupnay',
              'qulupnayi',
              'клубника',
              'клубники',
              'strawberry',
              'box',
              'gift',
              'в',
            ].includes(word) && q.split(' ').includes(word)
        )
    )
  )
  const amount = question.match(
    /(\d+(?:[.,]\d+)?)\s*(kg|кг|кило|kilo|gram|g|г|quti|box|шт)/i
  )
  function price(p) {
    let n = 1
    if (amount) {
      const unit = amount[2].toLowerCase()
      if ((p.unit === 'box') === ['quti', 'box', 'шт'].includes(unit))
        n =
          Number(amount[1].replace(',', '.')) / (/^(g|г)/.test(unit) ? 1000 : 1)
    }
    return (
      p.name[language] +
      ' · ' +
      n +
      ' ' +
      t(p.unit) +
      ' — ' +
      (p.stock ? money(n * p.price) : t('sold'))
    )
  }
  if (match) return price(match)
  if (score < 0.32) return null
  switch (kind) {
    case 'cheap':
      return available.length ? price(available[0]) : t('empty')
    case 'gift':
      return (
        available
          .filter((p) => p.category === 'gift')
          .map(price)
          .join('\n') || t('empty')
      )
    case 'prices':
      return available.map(price).join('\n') || t('empty')
    case 'delivery':
      return (
        t('delivery') +
        ' · ' +
        t('demo') +
        '\n' +
        t('city') +
        ' — ' +
        money(deliveryFees.city) +
        '\n' +
        t('region') +
        ' — ' +
        money(deliveryFees.region)
      )
    case 'cart':
      return t('cart') + ' · ' + money(total)
    case 'hours':
      return t('hours') + ' · 05:00–19:00'
    case 'contact':
      return 'Telegram · @Ravshanov_0001'
    case 'pay':
      return t('demo') + '\nUZCARD, HUMO, VISA, Click, Payme, ' + t('cash')
    case 'storage':
      return t('cold')
    case 'greeting':
      return t('hello') + ' ' + t('help')
    default:
      return null
  }
}
