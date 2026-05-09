<template>
  <div class="menuPage">
    <div class="pageContent">
      <div
        v-for="(menu, menuCategory) in menus"
        :key="menuCategory"
        class="menu card"
      >
        <h4 class="menuTitle">{{ menuCategory }}</h4>
        <div class="menuItem">
          <div
            v-for="(icon, index) in menu"
            :key="index"
            class="menuOpt"
            @click="toInfoPage(icon, index, menuCategory)"
          >
            <div class="item" v-show="icon.visible">
              <van-image
                radius="5"
                width="25"
                height="25"
                :src="icon.imgSrc"
              ></van-image>
              <div class="iconName">{{ icon.name }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Toast, Dialog } from 'vant'
import { mapState } from 'vuex'
import { visible } from '../../api/shared.js'
import network from '../../utils/network'

export default {
  name: 'MenuPage',
  data() {
    return {
      user: JSON.parse(sessionStorage.getItem('userDetail')),
      // menu: {
      //   accessPermission: true,
      //   buildingRepair: true,
      //   carWashServiceApply: true, //
      //   complaintsSuggestions: true,
      //   conferenceRequestResponse: true, //
      //   haircutReservation: true, //
      //   itemExitForm: true,
      //   keyAllocation: true,
      //   lostItemTransfer: true,
      //   mediaForm: true,
      //   minorAccess: true,
      //   officeRoom: true,
      //   promoItem: true,
      //   propertyServiceConsult: true, //
      //   renovationConstruction: true, //
      //   shiftRoom: true, //
      // },
      menus: {
        房屋服务: [
          {
            name: '办公用房',
            pathPage: 'officeRoom',
            imgSrc: require('../../assets/svg/officeRoom.png'),
            visible: true,
          },
          {
            name: '钥匙领用',
            pathPage: 'keyAllocation',
            imgSrc: require('../../assets/svg/keyAllocation.png'),
            visible: true,
          },
          {
            name: '倒班宿舍',
            pathPage: 'shiftRoom',
            imgSrc: require('../../assets/svg/shiftRoom.png'),
            visible: true,
          },
        ],
        车辆服务: [
          {
            name: '地下车库长期停放',
            pathPage: 'parkingLongTerm',
            imgSrc: require('../../assets/svg/parkingLongTerm.png'),
            visible: true,
          },
          {
            name: '洗车服务',
            pathPage: 'carWashServiceApply',
            imgSrc: require('../../assets/svg/carWashServiceApply.png'),
            visible: true,
          },
        ],
        后勤服务: [
          {
            name: '失物移交登记',
            pathPage: 'lostItemTransfer',
            imgSrc: require('../../assets/svg/lostItemTransfer.png'),
            visible: true,
          },
          {
            name: '物品出门单',
            pathPage: 'itemExitForm',
            imgSrc: require('../../assets/svg/itemExitForm.png'),
            visible: true,
          },
          {
            name: '楼内报修',
            pathPage: 'buildingRepair',
            imgSrc: require('../../assets/svg/buildingRepair.png'),
            visible: true,
          },
          {
            name: '多媒体播放',
            pathPage: 'mediaForm',
            imgSrc: require('../../assets/svg/mediaForm.png'),
            visible: true,
          },
          {
            name: '宣传物品摆放',
            pathPage: 'promoItem',
            imgSrc: require('../../assets/svg/promoItem.png'),
            visible: true,
          },
          {
            name: '投诉及建议',
            pathPage: 'complaintsSuggestions',
            imgSrc: require('../../assets/svg/complaintsSuggestions.png'),
            visible: true,
          },
          {
            name: '物业综合服务咨询',
            pathPage: 'propertyServiceConsult',
            imgSrc: require('../../assets/svg/propertyServiceConsult.png'),
            visible: true,
          },
          {
            name: '理发预约',
            pathPage: 'haircutReservation',
            imgSrc: require('../../assets/svg/haircutReservation.png'),
            visible: true,
          },
          {
            name: '改造施工',
            pathPage: 'renovationConstruction',
            imgSrc: require('../../assets/svg/renovationConstruction.png'),
            visible: true,
          },
          {
            name: '会务需求响应',
            pathPage: 'conferenceRequestResponse',
            imgSrc: require('../../assets/svg/conferenceRequestResponse.png'),
            visible: true,
          },
        ],
        门禁服务: [
          {
            name: '准入权限',
            pathPage: 'accessPermission',
            imgSrc: require('../../assets/svg/accessPermission.png'),
            visible: true,
          },
          {
            name: '未成年人进楼',
            pathPage: 'minorAccess',
            imgSrc: require('../../assets/svg/minorAccess.png'),
            visible: true,
          },
        ],
      },
      dept: '',
    }
  },
  computed: {
    showNotify() {
      return this.user?.name === ''
    },
  },
  mounted() {
    this.getVisible()
    const a = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0]
      .ancestorDepartments
    this.dept = `${a[1].name}-${a[0].name}`
  },
  methods: {
    getVisible() {
      visible({ workNum: this.user.userName }).then((res) => {
        if (res.code === 200) {
          this.updateMenuVisibility(res.data, this.menus)
        }
      })
    },
    updateMenuVisibility(menu, menus) {
      for (const category in menus) {
        menus[category].forEach((item) => {
          if (menu[item.pathPage] !== undefined) {
            item.visible = menu[item.pathPage]
          }
        })
      }
    }, // 通用跳转方法
    toInfoPage(icon, index, category) {
      // 页面跳转或弹出 dialog
      const dialogPages = [
        'renovationConstruction',
        'conferenceRequestResponse',
        'haircutReservation',
        'complaintsSuggestions',
        'propertyServiceConsult',
        'carWashServiceApply',
        'parkingLongTerm', // 未开放
        'accessPermission',
        'minorAccess',
        'lostItemTransfer',
        'buildingRepair',
      ]
      if (dialogPages.includes(icon.pathPage)) {
        this.showDialog(icon.pathPage)
      } else {
        this.$router.replace({
          path: icon.pathPage,
        })
      }
    },

    // 显示 dialog 弹窗
    showDialog(pageName) {
      let message = ''
      let phoneNumber = ''
      switch (pageName) {
        case 'renovationConstruction':
          message = '改造施工电话：'
          phoneNumber = '20888427'
          break
        case 'conferenceRequestResponse':
          message = '会务需求电话：'
          phoneNumber = '20888704'
          break
        case 'haircutReservation':
          message = '理发预约电话：'
          phoneNumber = '20888518'
          break
        case 'propertyServiceConsult':
          message = '物业综合服务咨询电话：'
          phoneNumber = '20888899'
          break
        case 'complaintsSuggestions':
          message = '投诉及建议电话：'
          phoneNumber = '20888420'
          break
        case 'carWashServiceApply':
          message = '洗车电话：'
          phoneNumber = '20888899'
          break
        case 'buildingRepair': //暂时仅有紧急报修
          message = '紧急报修电话：'
          phoneNumber = '20888899'
          break

        default:
          message = '该功能未开放'
      }
      if (phoneNumber) {
        message += `<a href="tel:${phoneNumber}" style="color: #007FFF;">${phoneNumber}</a>`
      }

      Dialog.alert({
        title: '温馨提示',
        message: message,
        // theme: 'round-button',
        showCancelButton: false,
        confirmButtonColor: '#646566',
      }).then(() => {
        // 你可以根据需求做进一步处理，比如跳转或者其他操作
      })
    },

    // 通用跳转方法
    // toInfoPage(icon, index, category) {
    //   // 根据类别做不同的处理逻辑
    //   if (category === '后勤' && index === 2) {
    //     this.showCarApplyDialog()
    //   } else if (category === '法律' && index === 0) {
    //     this.showSoftwarePromiseDialog()
    //   } else {
    //     this.$router.replace({
    //       path: icon.pathPage,
    //       // query: icon.pathPage,
    //     })
    //   }
    // },
    showCarApplyDialog() {
      Dialog.setDefaultOptions({
        title: '温馨提示',
        message: '申请车牌时，请在备注一栏填写申请人工号',
        theme: 'round-button',
        showCancelButton: false,
        messageAlign: 'left',
      })
      Dialog.alert().then(() => {
        var oA = document.createElement('a')
        oA.href = 'https://wx.deliyun.cn/addcard?punitId=11323&pgIds=6837'
        oA.target = '_self'
        oA.click()
      })
    },
    showSoftwarePromiseDialog() {
      // 可以根据需要处理具体的 dialog
      this.$router.push('/softwarePromise')
    },
  },
}
</script>

<style scoped lang="less">
/* 样式保持不变，主要优化逻辑部分 */
.menuPage {
  height: 100%;
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  background-color: rgb(242, 243, 250);
  padding: 6px;

  .pageContent {
    height: calc(100vh - 20px);
    overflow: scroll;

    .menu {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;

      .menuTitle {
        margin-bottom: 8px;
        height: 24px;
        font-size: 15px;
      }

      .menuItem {
        text-align: center;
        display: flex;
        justify-content: flex-start;
        width: 100%;
        flex-wrap: wrap;

        .menuOpt {
          width: calc((100%) / 4);
          display: flex;
          height: 100%;
          justify-content: center;
          align-items: center;
          margin: 8px 0;
          color: #000;

          .item {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-size: 12px;

            .iconName {
              width: 80px;
              margin: 3px 0;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }
        }
      }
    }
    .card {
      // box-sizing: border-box;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      padding: 16px;
      margin: 10px;
      transition: box-shadow 0.3s ease-in-out;
    }
  }
}
</style>
