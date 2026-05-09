<!--
* @description less
* @fileName menuPage.vue
* @author swzhao
* @date 2021/02/01 13:37:26
!-->
<template>
  <div class="menuPage">
    <van-notice-bar left-icon="volume-o" background="#06001a" color="rgba(230, 230, 230, 0.37)" :scrollable="false" style="font-size: 13px" v-show="showNotify">
      <van-swipe vertical class="notice-swipe" :autoplay="3000" :show-indicators="false">
        <van-swipe-item>如遇登陆异常，请您退出本应用后重新进入</van-swipe-item>
        <van-swipe-item>如还有问题，请通过蓝信工作台-67400支持报修</van-swipe-item>
        <van-swipe-item>选择：【综合管理-业务系统报修-其他】</van-swipe-item>
      </van-swipe>
    </van-notice-bar>
    <div class="pageTitle">
      <div class="title" v-if="user">
        <div class="name">
          欢迎您
          <div style="margin-left: 5px">
            <van-tag type="primary" size="medium"> {{ user?.nickName ? user?.nickName : '' }}</van-tag>
          </div>
        </div>
        <div class="unit" v-if="dept">
          {{ dept }}
        </div>
      </div>
    </div>
    <div class="pageContent">
      <div class="menu">
        <div class="menuTitle">人力</div>
        <div class="menuItem">
          <div v-for="(icon, index) in menuDataHR" :key="index" class="menuOpt" @click="toInfoPageHR(icon, index)">
            <div class="item">
              <van-image radius="5" width="25" height="25" :src="icon.imgSrc"></van-image>
              <div class="iconName">
                {{ icon.name }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="menu">
        <div class="menuTitle">工会</div>
        <div class="menuItem">
          <div v-for="(icon, index) in menuDataLabor" :key="index" class="menuOpt" @click="toInfoPage1(icon, index)">
            <div class="item">
              <van-image radius="5" width="25" height="25" :src="icon.imgSrc"></van-image>
              <div class="iconName">
                {{ icon.name }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="menu">
        <div class="menuTitle">法律</div>
        <div class="menuItem">
          <div v-for="(icon, index) in menuDataInformatization" :key="index" class="menuOpt" @click="toInfoPage2(icon, index)">
            <div class="item">
              <van-image radius="5" width="25" height="25" :src="icon.imgSrc"></van-image>
              <div class="iconName">
                {{ icon.name }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="menu">
        <div class="menuTitle">后勤</div>
        <div class="menuItem">
          <div v-for="(icon, index) in menuData" :key="index" class="menuOpt" @click="toInfoPage(icon, index)">
            <div class="item">
              <van-image radius="5" width="25" height="25" :src="icon.imgSrc"></van-image>
              <div class="iconName">
                {{ icon.name }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {Toast} from 'vant'
  import network from '../utils/network'
  import routeTo from '../utils/routeTo'
  import svgIcon from '../components/__components/__svgIcon.vue'
  import {Dialog} from 'vant'
  import {mapState} from 'vuex'

  export default {
    name: 'MenuPage',
    props: {},
    components: {svgIcon, [Dialog.Component.name]: Dialog.Component},
    data() {
      return {
        user: {},
        menuData: [
          {
            name: '固话申请',
            pathPage: 'fixedPhoneApply',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/guhua.svg')
          },
          {
            name: '移动号码申请',
            pathPage: 'telephoneApply',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/shoujihaoma.svg')
          },
          {
            name: '车牌注册',
            pathPage: 'carApply',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/chepai.svg')
          },
          {
            name: '龙华充电桩申请',
            pathPage: 'carApply',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/chongdianzhuang.svg')
          }
        ],
        menuDataLabor: [
          {
            name: '工会办公室用印申请',
            pathPage: 'officeSealApply',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/yongyin.svg')
          },
          {
            name: '工会用印申请',
            pathPage: 'unionSealApply',
            iconType: 'icon-icon_yingyongguanli',
            imgSrc: require('../assets/svg/yongyin2.svg')
          }
          // {
          // 	name: "慰问金发放及困难补助金",
          // 	pathPage: "condolenceMoneyApply",
          // 	iconType: "icon-icon_yingyongguanli",
          // 	imgSrc: require("../assets/svg/kunnan.svg")
          // },
        ],
        menuDataHR: [
          {
            name: '租房补助',
            pathPage: 'zfbzHome',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/zfbz.svg')
          }
        ],
        menuDataInformatization: [
          {
            name: '正版软件承诺',
            pathPage: 'softwarePromise',
            iconType: 'thanatosplanemodel',
            imgSrc: require('../assets/svg/promise.svg')
          }
          //   {
          //     name: '培训请假',
          //     pathPage: 'softwarePromise',
          //     iconType: 'thanatosplanemodel',
          //     imgSrc: require('../assets/svg/promise.svg')
          //   }
        ],
        dept: '',
        imgData: [
          {
            id: 1,
            imgSrc: require('../assets/images/banner1.png')
          },
          {
            id: 2,
            imgSrc: require('../assets/images/banner2.png')
          },
          {
            id: 3,
            imgSrc: require('../assets/images/banner3.png')
          },
          {
            id: 4,
            imgSrc: require('../assets/images/banner1.png')
          },
          {
            id: 5,
            imgSrc: require('../assets/images/banner2.png')
          }
        ]
      }
    },
    computed: {
      showNotify() {
        return this.user?.name === ''
      }
    },
    created() {},
    mounted() {
      this.user = JSON.parse(sessionStorage.getItem('userDetail'))
      const a = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments
      this.dept = `${a[1].name}-${a[0].name}`
    },
    watch: {},
    methods: {
      toInfoPage(item, index) {
        if (index == 2) {
          Dialog.setDefaultOptions({
            title: '温馨提示',
            message: '申请车牌时，请在备注一栏填写申请人工号',
            theme: 'round-button',
            showCancelButton: false,
            height: '',
            messageAlign: 'left'
          })
          Dialog.alert().then(() => {
            var oA = document.createElement('a') //创建a标签
            oA.href = 'https://wx.deliyun.cn/addcard?punitId=11323&pgIds=6837' //添加 href 属性
            oA.target = '_self' //添加 target 属性
            oA.click() //模拟点击
          })
        } else {
          this.$router.push(item.pathPage)
        }
      },
      toInfoPage1(item, index) {
        this.$router.push(item.pathPage)
      },
      toInfoPageHR(item, index) {
        this.$router.push(item.pathPage)
      },
      toInfoPage2(item, index) {
        if (index === 0) {
          this.$router.push(item.pathPage)
        } else {
          var oA = document.createElement('a') //创建a标签
          oA.href = 'https://comac-f.e.lanxin.cn/training_leave_test/' //添加 href 属性
          oA.target = '_self' //添加 target 属性
          oA.click() //模拟点击
        }
      }
    }
  }
</script>

<style scoped lang="less">
  .notice-swipe {
    height: 40px;
    line-height: 40px;
  }

  .menuPage {
    height: 100%;
    width: 100%;
    overflow: hidden;
    box-sizing: border-box;
    background-color: rgb(242, 243, 250);

    .pageTitle {
      display: flex;
      width: 100%;
      height: 150px;
      align-items: center;
      background-image: url('../assets/images/banner.jpeg');
      background-repeat: no-repeat;
      background-size: 100% 100%;
      letter-spacing: 1px;

      .title {
        width: 75%;
        margin-left: 50px;
        display: flex;
        flex-direction: column;
        font-weight: 550;
        align-items: flex-start;
        color: #fff;

        .name {
          font-size: 18px;
          display: flex;
          align-items: center;
        }

        .unit {
          font-size: 12px;
          margin: 10px 0;
          color: rgba(230, 230, 230, 0.37);
        }
      }
    }

    .pageContent {
      height: calc(100vh - 215px);
      overflow: scroll;

      .menu {
        margin: 8px;
        background-color: #fff;
        border-radius: 5px;
        box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        padding: 8px;

        .menuTitle {
          margin: 8px 8px;
          height: 24px;
          border-bottom: 1px solid #b3b3b3;
          font-size: 15px;
          color: #b3b3b3;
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

      .news {
        margin: 10px;
        background-color: #fff;
        border-radius: 5px;
        box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        height: 150px;
      }

      .process {
        margin: 8px;
        background-color: #fff;
        border-radius: 5px;
        box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        padding: 8px;

        .processTitle {
          margin: 8px 8px;
          height: 24px;
          border-bottom: 1px solid #b3b3b3;
          font-size: 15px;
          color: #b3b3b3;
        }
      }
    }
  }

  a {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .my-swipe .van-swipe-item {
    color: #fff;
    font-size: 20px;
    text-align: center;
    overflow: hidden;
    height: 150px;
  }
</style>
