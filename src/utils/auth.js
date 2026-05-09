import Cookies from 'js-cookie'

const TokenKey = 'token'
const token = process.env.VUE_APP_OPEN_TOKEN
export function getToken() {
  return localStorage.getItem(TokenKey) || Cookies.get(TokenKey)
}

export function setToken(token) {
  Cookies.set(TokenKey, token)
  return localStorage.setItem(TokenKey, token)
}

export function removeToken() {
  Cookies.remove(TokenKey)
  return localStorage.removeItem(TokenKey)
}

export function storeData(key, value) {
  // Cookies.set(key, value)
  sessionStorage.setItem(key, value)
}

export function getStoreData(key) {
  return Cookies.get(key) || localStorage.getItem(key)
}
