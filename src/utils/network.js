import axios from 'axios'
import { Toast } from 'vant'
import { sysId } from '../../project.config'
import AESUtil from './AESUtil'
import routeTo from '../utils/routeTo'
import store from '../store/store.config'
/**
 * 统一处理网络请求的响应拦截处理方式，
 */
axios.interceptors.request.use(
  (config) => {
    config.withCredentials = true // 允许携带token ,这个是解决跨域产生的相关问题
    config.baseURL = process.env.VUE_APP_BASE_NETWORK_API
    // config.timeout = 6000;
    const token = sessionStorage.getItem('token')
    const isToken = (config.headers || {}).isToken === false
    if (token && !isToken) {
      config.headers['Authorization'] = 'Bearer ' + token
    }
    return config
  },
  (error) => {
    // 服务器状态码不是2开头的的情况
    // 这里可以跟你们的后台开发人员协商好统一的错误状态码
    // 然后根据返回的状态码进行一些操作，例如登录过期提示，错误提示等等
    // 下面列举几个常见的操作，其他需求可自行扩展
    if (error.response.status) {
      switch (error.response.status) {
        // 404请求不存在
        case 404:
          Toast.fail({
            message: '404\n网络请求不存在',
            duration: 1500,
            forbidClick: true,
          })
          break
        // 其他错误，直接抛出错误提示
        default:
          Toast.fail({
            message: `${error.response.status}\n${error.response.data.msg}`,
            duration: 1500,
            forbidClick: true,
          })
      }
      return Promise.reject(error.response)
    }
    return Promise.reject(error.response)
  }
)

axios.interceptors.response.use((response) => {
  // 如果返回的状态码为200，说明接口请求成功，可以正常拿到数据
  // 否则的话抛出错误
  if (response.status === 200) {
    if (response.data.code === 401) {
      sessionStorage.removeItem('shybLogin')
      sessionStorage.removeItem('token')
      const loginInfo = JSON.parse(localStorage.getItem('userDetail'))
      let userName = loginInfo.userName
      axios
        .post(`/app/login?sysId=${sysId}`, {
          userName: userName,
          password: AESUtil.aesEncrypt(userName),
        })
        .then((appRes) => {
          if (appRes.data.code === 200) {
            //存储项目用户
            store.commit('saveUserDetail', appRes.data)
            sessionStorage.setItem('token', appRes.data.token)
            sessionStorage.setItem('shybLogin', true)
            setTimeout(() => {
              window.location.reload()
            }, 1000)
          }
        })
    } else if (response.data.code === 404) {
      Toast.fail({
        message: '404\n网络请求不存在',
        duration: 1500,
        forbidClick: true,
      })
      return Promise.resolve(response)
    } else if (response.data.code === 500) {
      Toast.fail({
        message: response.data.msg || '服务器错误',
        duration: 1500,
        forbidClick: true,
      })
      return Promise.resolve(response)
    } else {
      return Promise.resolve(response)
    }
  }
  return Promise.reject(response)
})

function get(url, params, headers) {
  if (params) {
    params.sysId = sysId
  } else {
    params = { sysId }
  }
  if (!headers) {
    headers = {}
  }
  headers['Content-Type'] = 'application/json;charset=utf-8'
  return new Promise((resolve, reject) => {
    axios
      .get(url, {
        params,
        headers,
      })
      .then((res) => {
        resolve(res.data)
      })
      .catch((err) => {
        reject(err.data)
      })
  })
}

function getBlob(url, params, headers) {
  if (params) {
    params.sysId = sysId
  } else {
    params = { sysId }
  }
  if (!headers) {
    headers = {}
  }
  headers['Content-Type'] = 'application/x-www-form-urlencoded;charset=UTF-8'
  return new Promise((resolve, reject) => {
    axios
      .get(url, {
        params,
        headers,
        responseType: 'blob',
      })
      .then((res) => {
        resolve(res.data)
      })
      .catch((err) => {
        reject(err.data)
      })
  })
}

function post(url, params, headers) {
  url = `${url}?sysId=${sysId}`
  if (!headers) {
    headers = {}
  }
  if (!headers['Content-Type']) {
    headers['Content-Type'] = 'application/json;charset=utf-8'
  }
  return new Promise((resolve, reject) => {
    axios
      .post(url, params, { headers })
      .then((res) => {
        resolve(res.data)
      })
      .catch((err) => {
        reject(err.data)
      })
  })
}

function put(url, params, headers) {
  url = `${url}?sysId=${sysId}`
  if (!headers) {
    headers = {}
  }
  if (!headers['Content-Type']) {
    headers['Content-Type'] = 'application/json;charset=utf-8'
  }
  return new Promise((resolve, reject) => {
    axios
      .put(url, params, { headers })
      .then((res) => {
        resolve(res.data)
      })
      .catch((err) => {
        reject(err.data)
      })
  })
}

export default { get, getBlob, post, put }
