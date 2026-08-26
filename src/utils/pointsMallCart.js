const CART_KEY = 'pointsMallCart'
const ADDRESS_KEY = 'pointsMallReceiver'

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '')
    return value || fallback
  } catch (error) {
    return fallback
  }
}

export function getCart() {
  const value = readJson(CART_KEY, [])
  return Array.isArray(value) ? value : []
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(Array.isArray(items) ? items : []))
}

export function addToCart(goods, quantity = 1) {
  const cart = getCart()
  const current = cart.find((item) => String(item.goodsId) === String(goods.goodsId))
  const nextQuantity = Math.max(1, Number(quantity) || 1)
  if (current) {
    current.quantity = Math.min(Number(goods.stockAvailable) || 0, Number(current.quantity) + nextQuantity)
    current.pointsPrice = Number(goods.pointsPrice) || 0
    current.stockAvailable = Number(goods.stockAvailable) || 0
    current.coverUrl = goods.coverUrl || ''
  } else {
    cart.push({
      goodsId: goods.goodsId,
      goodsName: goods.goodsName || '',
      goodsType: goods.goodsType || 'physical',
      coverUrl: goods.coverUrl || '',
      pointsPrice: Number(goods.pointsPrice) || 0,
      stockAvailable: Number(goods.stockAvailable) || 0,
      quantity: Math.min(Number(goods.stockAvailable) || nextQuantity, nextQuantity),
      selected: true
    })
  }
  saveCart(cart)
  return cart
}

export function removeCartItems(goodsIds) {
  const idSet = new Set((goodsIds || []).map(String))
  const cart = getCart().filter((item) => !idSet.has(String(item.goodsId)))
  saveCart(cart)
  return cart
}

export function getReceiver() {
  return readJson(ADDRESS_KEY, {
    receiverName: '',
    receiverMobile: '',
    receiverAddress: ''
  })
}

export function saveReceiver(receiver) {
  localStorage.setItem(ADDRESS_KEY, JSON.stringify({
    receiverName: receiver.receiverName || '',
    receiverMobile: receiver.receiverMobile || '',
    receiverAddress: receiver.receiverAddress || ''
  }))
}
