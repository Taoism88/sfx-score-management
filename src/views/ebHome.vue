<!--  -->
<template>
  <div class="sharedHome">
    <div class="bg"></div>
    <div class="title">
      <div class="name">
        欢迎您!
        <span> {{ user.name }}</span>
      </div>
      <div class="unit">
        {{ user.dept }}
      </div>
    </div>
    <div class="taskCard">
      <div class="toTask" @click="cardClick('我要办')">
        <!-- <Card title="我要办" @cardClick="cardClick"></Card> -->
      </div>
      <div class="rightPart">
        <div class="toSearch" @click="cardClick('我要查')"></div>
        <div class="toAsk" @click="cardClick('我要问')"></div>
        <!-- <Card class="toSearch" title="我要查" @cardClick="cardClick"></Card>
        <Card class="toAsk" title="我要问" @cardClick="cardClick"></Card> -->
      </div>
    </div>

    <div class="notice card">
      <h4>通知</h4>
    </div>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';
import Card from '@/views/sharedPlatform/component/Card'

export default {
  //import引入的组件需要注入到对象中才能使用
  components: { Card },
  data() {
    //这里存放数据
    return {
      user: {},
    }
  },
  //监听属性 类似于data概念
  computed: {},
  //监控data中的数据变化
  watch: {},
  //方法集合
  methods: {
    getUserInfo() {
      const userDetail = JSON.parse(sessionStorage.getItem('userDetail'))
      this.user = {
        name: userDetail?.nickName || '',
        dept: userDetail?.dept?.deptName || '',
      }
    },
    cardClick(param) {
      console.log('cardClick', param)
      if (param === '我要办') {
        this.$router.push({ path: '/myTask' })
      } else if (param === '我要查') {
        this.$router.push({ path: '/searchPage' })
      }
    },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getUserInfo()
  },
  beforeCreate() {}, //生命周期 - 创建之前
  beforeMount() {}, //生命周期 - 挂载之前
  beforeUpdate() {}, //生命周期 - 更新之前
  updated() {}, //生命周期 - 更新之后
  beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {}, //生命周期 - 销毁完成
  activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style scoped lang="less">
//@import url(); 引入公共css类
.sharedHome {
  position: relative;
  height: 100%;
  padding: 30px 16px;
  // background-color: rgb(242, 243, 250);
  .bg {
    position: absolute; /* 将背景图片固定在最底层 */
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: contain;
    background-image: url('../assets/images/homeBg.png');
    background-repeat: no-repeat; /* 背景图片平铺 */
    z-index: -1; /* 确保其在其他元素下方 */
    background-color: rgb(242, 243, 250);
  }

  .title {
    margin: 30px auto;

    .name {
      margin: 10px auto;
      font-size: 18px;
      font-weight: 600;
    }
    .unit {
      font-size: 14px;
    }
  }

  .taskCard {
    display: grid;
    grid-template-columns: 50% 50%;
    grid-gap: 8px;
    width: 100%;
    height: 200px;
    .toTask {
      display: grid;
      grid-template-rows: 1fr;
      height: 100%;
      width: 164px;
      background-image: url('../assets/images/taskCard.png');
      background-repeat: no-repeat; /* 背景图片平铺 */
      background-size: cover;
    }

    .rightPart {
      display: grid;
      grid-template-rows: 1fr 1fr;
      grid-gap: 8px;
      width: 164px;
      height: 100%;
      .toSearch {
        height: 96px;
        background-image: url('../assets/images/searchCard.png');
        background-repeat: no-repeat; /* 背景图片平铺 */
        background-size: cover;
      }
      .toAsk {
        height: 96px;
        background-image: url('../assets/images/askCard.png');
        background-repeat: no-repeat; /* 背景图片平铺 */
        background-size: cover;
      }
    }
  }

  .notice {
    margin-top: 20px !important;
    height: 100px;
  }
  .card {
    // box-sizing: border-box;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 16px;
    // margin: 10px;
    transition: box-shadow 0.3s ease-in-out;
  }
}
</style>
