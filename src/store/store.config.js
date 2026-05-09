import Vue from 'vue'
import Vuex from 'vuex'
import { storeData, getStoreData, setToken } from '@/utils/auth'
import routeTo from '../utils/routeTo'
import router from '../router'
import network from '../utils/network'

Vue.use(Vuex)
export default new Vuex.Store({
  state: {
    // 蓝信用户基础信息
    userInfo: {},
    basicInfo: {},
    accessToken: '',
    baseRequest: {},
    rightIconClick: () => {
      console.log('fromState')
    },
    rootPathList: [
      {
        rootName: '首页',
        toPath: '/home',
        rootIcon: 'icon-zhuye',
        rootIconActived: 'icon-zhuye',
        rootActived: true,
      },
      {
        rootName: '我的',
        toPath: '/myIndex',
        rootIcon: 'icon-wode1',
        rootIconActived: 'icon-wode1',
        rootActived: false,
      },
    ],
    todoTotal: 0,
  },
  getters: {
    userRole(state) {
      const userDetail = JSON.parse(getStoreData('userDetail'))
      // const roleArr = state.userInfo.userRole;
      const roleArr = userDetail ? userDetail.roles : []
      if (roleArr && roleArr.length > 0) {
        return roleArr
      }
      return []
    },
    userDetail(state) {
      return JSON.parse(getStoreData('userDetail'))
    },
    lxInfo() {
      return JSON.parse(getStoreData('lxInfo'))
    },
  },
  mutations: {
    // 保存lx用户信息
    saveUserInfo(state, payload) {
      //   state.userInfo = payload
      storeData('lxInfo', JSON.stringify(payload))
    },
    saveUserInfoDetail(state, payload) {
      storeData('lxInfoDetail', JSON.stringify(payload))
    },
    saveUserOrgDetail(state, payload) {
      // state.userInfo = payload;
      storeData('lxInfoOrg', JSON.stringify(payload))
    },
    // 保存系统用户信息
    saveUserDetail(state, payload) {
      state.userInfo = payload.userDetail
      //拿不到很奇怪
      state.basicInfo = payload.userDetail
      storeData('currUser', payload.userDetail.userName)
      storeData('userDetail', JSON.stringify(payload.userDetail))
    },
    // 保存Authorization
    saveAccessToken(state, payload) {
      state.accessToken = payload
    },
    addUserInfo(state, { key, value }) {
      state.userInfo[key] = value
      // storeData(key,value)
    },
    changeRootPath(state, { rootPath, index }) {
      router.push(rootPath)
      state.rootPathList.forEach((ele) => {
        ele.rootActived = false
      })
      state.rootPathList[index].rootActived = true
    },
    setTodoTotal(state, res) {
      state.todoTotal = res
    },
  },
  actions: {
    getTodoTotal(context, creatorCode) {
      network
        .get(`/sh/approve/task/count`, { creatorCode: creatorCode })
        .then((res) => {
          context.commit('setTodoTotal', res)
        })
    },
  },
})
