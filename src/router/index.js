import Vue from 'vue'
import Router from 'vue-router'
import Home from '../views/pointsHome.vue'
import myIndex from '@/views/myIndex'

Vue.use(Router)

export default new Router({
  // mode: 'history',
  routes: [
    {
      path: '/',
      name: '我的积分',
      component: Home,
      meta: {
        title: '我的积分',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/home',
      name: '我的积分',
      component: Home,
      meta: {
        title: '我的积分',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/aboutUs',
      name: '关于我们',
      component: () => import('../views/sharedPlatform/aboutUs.vue'),
      meta: {
        title: '关于商飞行积分管理系统',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/pointsBill',
      name: '积分收支记录',
      component: () => import('../views/pointsManagement/pointsBill.vue'),
      meta: {
        title: '积分收支记录',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/pointsMall',
      name: '积分商城',
      component: () => import('../views/pointsManagement/pointsMall/index.vue'),
      meta: {
        title: '积分商城',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/pointsMall/goods/:goodsId',
      name: '商品详情',
      component: () => import('../views/pointsManagement/pointsMall/goodsDetail.vue'),
      meta: {
        title: '商品详情',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/pointsMall/checkout',
      name: '确认兑换',
      component: () => import('../views/pointsManagement/pointsMall/checkout.vue'),
      meta: {
        title: '确认兑换',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/pointsMall/orders',
      name: '我的兑换订单',
      component: () => import('../views/pointsManagement/pointsMall/orderList.vue'),
      meta: {
        title: '我的兑换订单',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/pointsMall/orders/:orderId',
      name: '兑换订单详情',
      component: () => import('../views/pointsManagement/pointsMall/orderDetail.vue'),
      meta: {
        title: '兑换订单详情',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/questionnaireList',
      name: '问卷调查',
      component: () =>
          import('../views/pointsManagement/questionnaireList.vue'),
      meta: {
        title: '问卷调查',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/feedbackHome',
      name: '意见反馈',
      component: () =>
          import('../views/pointsManagement/feedback/feedbackHome.vue'),
      meta: {
        title: '意见反馈',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/feedback-detail',
      name: '我的反馈',
      component: () =>
          import('../views/pointsManagement/feedback/feedbackDetail.vue'),
      meta: {
        title: '我的反馈',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/versionHistory',
      component: () =>
          import('../views/sharedPlatform/component/versionHistory.vue'),
      meta: {
        title: '历史版本记录'
      }
    },
    {
      path: '/myIndex',
      name: '我的',
      // component: myIndex,
      component: () => import('../views/sharedPlatform/searchPage.vue'),
      meta: {
        title: '我的',
        showRight: true,
        showTab: true
      }
    },
    {
      path: '/blank',
      name: 'blank',
      meta: {
        showRight: true,
        title: '登录中...',
        showTab: false
      },
      component: () => import('@/views/blank'),
      children: []
    },
    {
      path: '/softwarePromise',
      component: () => import('../views/shyb/softwarePromise.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/zfbzHome',
      component: () => import('../views/shyb/zfbz/home.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/zfbzApply',
      component: () => import('../views/shyb/zfbz/addApply.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/approveDetail',
      component: () => import('../views/shyb/ebRecordDetail.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/weekPaperDetail',
      component: () => import('../views/shyb/weekPaperDetail.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/weekPaperWatchDetail',
      component: () => import('../views/shyb/weekPaperWatchDetail.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/ebRecordDetail',
      component: () => import('../views/shyb/ebRecordDetail.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/condolenceMoneyApply',
      component: () => import('../views/shyb/condolenceMoneyApply.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/carApply',
      component: () => import('../views/shyb/carApply.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/fixedPhoneApply',
      component: () => import('../views/shyb/fixedPhoneApply.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/telephoneApply',
      component: () => import('../views/shyb/telephoneApply.vue'),
      meta: {
        auth: true,
        showTab: false
      }
    },
    {
      path: '/officeSealApply',
      component: () => import('../views/shyb/officeSealApply.vue')
    },
    {
      path: '/unionSealApply',
      component: () => import('../views/shyb/unionSealApply.vue')
    },
    // 运营
    {
      path: '/operationManage',
      component: () => import('../views/shyb/operationManage/index.vue')
    },
    // 服务大厅-我要办
    {
      path: '/myTask',
      component: () => import('../views/sharedPlatform/myTask.vue')
    },
    {
      path: '/searchPage',
      component: () => import('../views/sharedPlatform/searchPage.vue')
    },
    {
      path: '/officeRoom',
      component: () => import('../views/sharedPlatform/form/officeRoom.vue')
    },
    {
      path: '/keyAllocation',
      component: () => import('../views/sharedPlatform/form/keyAllocation.vue')
    },
    {
      path: '/mediaForm',
      component: () => import('../views/sharedPlatform/form/mediaForm.vue')
    },
    {
      path: '/promoItem',
      component: () => import('../views/sharedPlatform/form/promoItem.vue')
    },
    {
      path: '/itemExitForm',
      component: () => import('../views/sharedPlatform/form/itemExitForm.vue')
    },
    {
      path: '/AddItem',
      component: () => import('../views/sharedPlatform/component/AddItem.vue')
    },
    {
      path: '/detailPage',
      component: () => import('../views/sharedPlatform/form/detailPage.vue')
    },
    {
      path: '/shiftRoom',
      component: () => import('../views/sharedPlatform/form/shiftRoom.vue')
    },
    {
      path: '/buildingRepair',
      component: () => import('../views/sharedPlatform/form/buildingRepair.vue')
    },
    {
      path: '/dailyRepair',
      component: () => import('../views/sharedPlatform/form/dailyRepair.vue')
    },
    {
      path: '/approveCommit',
      component: () => import('../views/sharedPlatform/form/approveCommit.vue')
    }
  ]
})

//获取原型对象上的push函数
const originalPush = Router.prototype.push
//修改原型对象中的push方法
Router.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err)
}
