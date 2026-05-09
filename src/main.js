import Vue from 'vue'
import App from './App.vue'
import router from './router'
import '@/utils/Permission'
import './assets/style/common.less'
import store from './store/store.config'
import '@/utils/vantTools'
// import bluePrintLogin from './utils/newBlueLogin'
import { sysId } from '../project.config'
import VConsole from 'vconsole'
import VueQuillEditor from 'vue-quill-editor'

import 'quill/dist/quill.core.css' // import styles
import 'quill/dist/quill.snow.css' // for snow theme
import 'quill/dist/quill.bubble.css' // for bubble theme

Vue.use(VueQuillEditor)

console.log(process.env.NODE_ENV)
if (sysId.includes('test')) {
  const vconsole = new VConsole({ theme: 'dark' })
  Vue.use(vconsole)
}

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount('#app')
