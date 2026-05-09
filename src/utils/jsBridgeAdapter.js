/* eslint-disable */
const browser = {
  versions: (function a() {
    const u = window.navigator.userAgent
    return {
      trident: u.indexOf('Trident') > -1, // IE内核
      presto: u.indexOf('Presto') > -1, // opera内核
      webKit: u.indexOf('AppleWebKit') > -1, // 苹果、谷歌内核
      gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') === -1, // 火狐内核
      mobile: !!u.match(/AppleWebKit.*Mobile.*/) || !!u.match(/AppleWebKit/), // 是否为移动终端
      ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), // ios终端
      android: u.indexOf('Android') > -1 || u.indexOf('Linux') > -1, // android终端或者uc浏览器
      iPhone: u.indexOf('iPhone') > -1 || u.indexOf('Mac') > -1, // 是否为iPhone或者安卓QQ浏览器
      iPad: u.indexOf('iPad') > -1, // 是否为iPad
      webApp: u.indexOf('Safari') === -1, // 是否为web应用程序，没有头部与底部
      weixin: u.indexOf('MicroMessenger') === -1, // 是否为微信浏览器
      lanxin: u.indexOf('Lanxin') > -1,
      alipay: u.indexOf('alipayclient') > -1,
      ding: u.indexOf('dingtalk') > -1
    }
  })()
}
const s = document.createElement('script')
s.type = 'text/javascript'
if (browser.versions.alipay) {
  // 支付宝
  s.src = 'https://gw.alipayobjects.com/as/g/h5-lib/alipayjsapi/3.1.1/alipayjsapi.min.js'
  document.body.appendChild(s)
} else if (browser.versions.weixin) {
  // 微信
  function wxback() {
    if (typeof WeixinJSBridge === 'undefined') {
      if (document.addEventListener) {
        document.addEventListener('WeixinJSBridgeReady', onBridgeReady, false)
      } else if (document.attachEvent) {
        document.attachEvent('WeixinJSBridgeReady', onBridgeReady)
        document.attachEvent('onWeixinJSBridgeReady', onBridgeReady)
      }
    } else {
      onBridgeReady()
    }
  }
} else if (browser.versions.lanxin) {
  // 蓝信
  s.src = 'https://comac.e.lanxin.cn/js/jlanxin-1.0.0.js'
  document.body.appendChild(s)
} else if (browser.versions.ding) {
  //钉钉
  s.src = 'http://g.alicdn.com/dingding/open-develop/1.6.9/dingtalk.js'
  document.body.appendChild(s)
}
