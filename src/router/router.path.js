import AddApply from '../views/shyb/addApply.vue'
import RecordList from '../views/shyb/recordList.vue'
import TodoList from '../views/shyb/todoList.vue'

export default {
  home: {
    component: () => import('../views/pointsHome.vue')
  },
  pointsMall: {
    component: () => import('../views/pointsManagement/pointsMall/index.vue')
  },
  pointsMallGoodsDetail: {
    component: () => import('../views/pointsManagement/pointsMall/goodsDetail.vue')
  },
  pointsMallCheckout: {
    component: () => import('../views/pointsManagement/pointsMall/checkout.vue')
  },
  pointsMallOrderList: {
    component: () => import('../views/pointsManagement/pointsMall/orderList.vue')
  },
  pointsMallOrderDetail: {
    component: () => import('../views/pointsManagement/pointsMall/orderDetail.vue')
  },
  appIndex: {
    component: () => import('../views/appIndex.vue')
  },
  newsIndex: {
    component: () => import('../views/newsIndex.vue')
  },
  myIndex: {
    component: () => import('../views/myIndex.vue')
  },
  leaveHome: {
    headerTitleName: 'xxx',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/Home.vue')
  },
  carApply: {
    headerTitleName: 'xxx',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/carApply.vue')
  },
  addApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: AddApply
  },
  recordList: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: RecordList
  },
  todoList: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: TodoList
  },
  recordDetail: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/recordDetail.vue')
  },
  ebRecordDetail: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/ebRecordDetail.vue')
  },
  weekPaperDetail: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/weekPaperDetail.vue')
  },
  leaveTips: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/leaveTips.vue')
  },
  zfbzHome: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/zfbz/home.vue')
  },
  zfbzAddApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/zfbz/addApply.vue')
  },
  fixedPhoneApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/fixedPhoneApply.vue')
  },
  telephoneApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/telephoneApply.vue')
  },
  unionSealApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/unionSealApply.vue')
  },
  officeSealApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/officeSealApply.vue')
  },
  condolenceMoneyApply: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/condolenceMoneyApply.vue')
  },
  softwarePromise: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/shyb/softwarePromise.vue')
  },
  problemCreate: {
    headerTitleName: '',
    headerTitleRight: 'thanatoscaidan',
    component: () => import('../views/problem/Create.vue')
  }
}
