<template>
  <div class="app" style="height: 100%; width: 100%">
    <!-- <shNavComponents /> -->
    <div id="__navComponents" class="__navComponents">
      <div class="__content">
        <!-- <RouterView /> -->
        <RouterView v-if="appReady" />
      </div>
      <!-- <van-tabbar v-model="active" v-show="isShowTabs">
        <van-tabbar-item name="home" icon="wap-home-o" replace to="/home"
          >主页</van-tabbar-item
        >
        <van-tabbar-item
          name="setting"
          icon="user-o"
          :badge="todoTotal"
          replace
          to="/myIndex"
          >我的</van-tabbar-item
        >
      </van-tabbar> -->
    </div>
  </div>
</template>
<script>
import AESUtil from '../src/utils/AESUtil'
import bluePrintLogin from '@/utils/newBlueLogin'
import store from './store/store.config'
import network from './utils/network'
import shNavComponents from './components/__components/__shNavComponents.vue'
import { mapState } from 'vuex'

export default {
  name: 'App',
  components: {
    shNavComponents
  },
  data() {
    return {
      isShowTabs: true,
      active: 'home',
      // total: 0,
      showContent: false,
      appReady: false
    }
  },
  watch: {
    $route(to) {
      if (to.meta.showTab) {
        this.isShowTabs = true
      } else {
        this.isShowTabs = false
      }
    }
  },
  computed: {
    ...mapState(['todoTotal'])
  },
  created() {
    if (process.env.NODE_ENV == 'development') {
      sessionStorage.setItem(
        'lxInfo',
        JSON.stringify({
          orgId: '3760384',
          orgName: '中国商用飞机有限责任公司',
          name: '赵世伟',
          loginWays: [0],
          loginName: '',
          employeeNumber: '500729',
          gender: 1,
          avatarId: '3760384-Owhzqiql6n6lFVz75z0uG91EXHE3X',
          avatarUrl:
            'https://comacplus.e.lanxin.cn:10443/imana/imana/comac-lanxinpub/a125ba76-4531-4d3b-ae70-1d7752812942.jpg?op=image%2Fresize%2Cw_168%2Ch_168',
          email: '',
          signature: '',
          nationality: '',
          birthdate: '1970-01-01',
          mobilePhone: { countryCode: '86', number: '15869543110' },
          extraPhones: null,
          departments: null,
          idNumber: '',
          nativePlace: '',
          duties: '',
          parties: '',
          introduction: { introduction: '', mediaIds: null },
          extraFieldSet: {
            '3760384-08uqCxbEajaH6PKVPJFVeDCgnEgHLp': '',
            '3760384-K2uLKiR3xEmEfkAz0A3tp5EcAGwAIwX': '',
            '3760384-jzuMKCPbW6X6FgaqvaOILmbIlEknTp8': '',
            '3760384-rYuM3CmE6O0Otlr5Rr2Ul6oFey5KF89': ''
          },
          tags: null,
          education: null,
          career: null,
          status: 1,
          address: '',
          externalId: '',
          employid: '500729'
        })
      )
      sessionStorage.setItem(
        'lxInfoOrg',
        JSON.stringify([
          {
            ancestorDepartments: [
              {
                departmentId: '3760384-vAuVYSDXgD23IDyVzyKTkL6XwriP3G',
                name: '数字管理与办公运营室',
                externalId: ''
              },
              {
                departmentId: '3760384-37u0XHxbpx50fPjbYjysj8V7EDF8vB',
                name: '用户支持BU',
                externalId: ''
              },
              {
                departmentId: '3760384-OWuKlIqpvqaruVz75z0u0kP9kLCxRW',
                name: '信息化中心（流程与IT平台）',
                externalId: ''
              },
              {
                departmentId: '3760384-37u06uxbpx50fPjbYjyslnjkAmt8vB',
                name: '上航公司（基础能力中心）',
                externalId: ''
              },
              {
                departmentId: '3760384-7WuWjc8ry2mfajYXjltpOyoGz',
                name: '中国商用飞机有限责任公司',
                externalId: ''
              }
            ]
          }
        ])
      )

      const userName = '500729'
      if (!sessionStorage.getItem('token')) {
        network
          .post('/app/login', {
            userName,
            password: AESUtil.aesEncrypt(userName),
            identification: 0 //todo 用于测试
          })
          .then((appRes) => {
            let loginUser = appRes
            if (loginUser.code === 200) {
              //存储项目用户
              store.commit('saveUserDetail', loginUser)
              sessionStorage.setItem('token', loginUser.token)
              this.$router.replace({ path: '/home' })
            }
          })
          .finally(() => {
            this.appReady = true
          })
      } else {
        this.appReady = true
      }
    } else {
      let userName = this.$route.query.userName
      let type = this.$route.query.type
      let bizId = this.$route.query?.bizId
      let childId = this.$route.query?.childId
      console.log(userName, type, bizId, childId)

      if(type == "pointsBill"){

        sessionStorage.clear();
        let toPath = '/pointsBill';
        sessionStorage.setItem('toPath', toPath);

      }

      if (userName && type === 'WEEK') {
        localStorage.clear()
        sessionStorage.clear()
        network
          .post('/app/login', {
            userName,
            password: AESUtil.aesEncrypt(userName)
          })
          .then((appRes) => {
            let loginUser = appRes
            if (loginUser.code === 200) {
              //存储项目用户
              store.commit('saveUserDetail', loginUser)
              sessionStorage.setItem('token', loginUser.token)
              sessionStorage.setItem('shybLogin', true)
              let params = {
                _t: +new Date(),
                type,
                id: bizId,
                delForm: 'todo'
              }
              this.$router.replace({
                path: '/weekPaperDetail',
                query: params
              })
            }
          })
          .catch((reason) => {
            console.log(reason)
          })
      } else if (userName && type === 'WEEKTASK') {
        localStorage.clear()
        sessionStorage.clear()
        network
          .post('/app/login', {
            userName,
            password: AESUtil.aesEncrypt(userName)
          })
          .then((appRes) => {
            let loginUser = appRes
            if (loginUser.code === 200) {
              //存储项目用户
              store.commit('saveUserDetail', loginUser)
              sessionStorage.setItem('token', loginUser.token)
              sessionStorage.setItem('shybLogin', true)
              let params = {
                _t: +new Date(),
                type,
                id: childId,
                delForm: 'todo'
              }
              this.$router.replace({
                path: '/weekPaperWatchDetail',
                query: params
              })
            }
          })
          .catch((reason) => {
            console.log(reason)
          })
      } else {
        this.clearAllCookie()
        //获取蓝信用户
        bluePrintLogin()
          .then((res) => {
             if (res === '/pointsBill') {
               this.$router
                 .replace({
                   path: res,
                   query: {
                     _t: +new Date()
                   }
                 })
                 .catch((err) => {
                   err;
                 });
             }


            this.$store.dispatch('getTodoTotal', res.userDetail.userName)
            this.$router.replace({ path: '/home' })
          })
          .finally(() => {
            this.appReady = true
          })
      }
    }
  },
  methods: {
    clearAllCookie() {
      console.log(1)
      var keys = document.cookie.match(/[^ =;]+(?=\=)/g)
      if (keys) {
        for (var i = keys.length; i--; )
          document.cookie = keys[i] + '=0;expires=' + new Date(0).toUTCString()
      }
    }
  },
  mounted() {
    localStorage.removeItem('pageSize')
    localStorage.removeItem('scrollTop')
    localStorage.removeItem('page')
    localStorage.removeItem('classView')
    localStorage.removeItem('type')
  },
  deactivated() {
    localStorage.clear()
    sessionStorage.clear()
  }
}
</script>
<style lang="less">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
}

#app {
  ::v-deep .van-popover {
    display: none;
  }
}

.icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
}
.__navComponents {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow-x: hidden;

  .__navHeader {
    height: 2.75rem;
  }

  .__content {
    flex: 1;
    overflow: scroll;
    width: 100%;
  }

  .__tabs {
    height: 4rem;
  }
}
</style>
