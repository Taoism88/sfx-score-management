import axios from 'axios'
/*import Vue from "vue";*/
import { getToken } from '@/utils/auth'
import bluePrintLogin from '@/utils/bluePrintLogin'
import { Toast } from 'vant'
import { sysId } from '../../project.config'

export let isRelogin = false
axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8'
// 创建axios实例
const service = axios.create({
  // baseURL: '/api',//process.env.VUE_APP_BASE_API +
  baseURL: process.env.VUE_APP_BASE_API,
  timeout: 60000,
})

service.interceptors.request.use(
  (config) => {
    let token = getToken()
    // 是否需要设置 token
    const isToken = (config.headers || {}).isToken === false
    if (token && !isToken) {
      config.headers['Authorization'] = 'Bearer ' + token
    }
    config.params.sysid = sysId
    return config
  },
  (error) => {
    console.log(error)
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  (res) => {
    const data = res.data || {}
    const code = data.code || res.status
    if (code >= 200 && code < 300) {
      return data.data ? data.data : data
    } else {
      let errorMsg = errorHandle(data)
      let err = new Error(errorMsg)
      return Promise.reject(err)
    }
  },
  (error) => {
    let response = error.response ? error.response : {}
    let errorMsg = errorHandle(response)
    let err = new Error(errorMsg)
    return Promise.reject(err)
  }
)

// 获取接口返回的错误信息
function errorMessage(error) {
  const data = error.data ? error.data : {}
  let message = error.msg ? error.msg : data.msg ? data.msg : ''
  return message
}

// 根据http code 获取自定义的默认错误信息
function defaultMessage(code) {
  let defaultMsg = ''
  switch (code) {
    case 400:
      defaultMsg = '请求错误'
      break
    case 401:
      defaultMsg = '未登录或登录状态已过期，请重新登录'
      break
    case 403:
      defaultMsg = '没有权限，访问被拒绝'
      break
    case 404:
      defaultMsg = '访问的地址不存在'
      break
    case 500:
      defaultMsg = '服务器错误'
      break
    case 502:
      defaultMsg = '服务器繁忙，请稍后再试'
      break
    case 504:
      defaultMsg = '请求超时'
      break
    default:
      defaultMsg = '接口请求错误'
  }

  return defaultMsg
}

function errorHandle(error) {
  let code = error.code ? error.code : error.status ? error.status : 500
  let message = errorMessage(error)
  // 如果接口没有返回错误信息，则用默认错误信息
  if (!message) {
    message = defaultMessage(code)
  }
  if (code == 401) {
    //重新发起认证
    if (!isRelogin) {
      isRelogin = true
      bluePrintLogin().then(() => {})
      setTimeout(() => {
        isRelogin = false
      }, 30000)
    }
  } else {
    Toast(message)
  }
  //return code + ": " + message;
  return message
}

export default service
