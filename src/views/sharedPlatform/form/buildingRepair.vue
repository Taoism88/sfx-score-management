<!--  -->
<template>
  <div class="buildingRepair">
    <div class="content">
      <div
        v-for="(item, index) in repairList"
        :key="index"
        class="card"
        @click="toInfoPage(index)"
      >
        <div>{{ item.name }}</div>
      </div>
      <!-- <div class="urgRepair card">紧急保修</div>
      <div class="dlyRepair card">日常保修</div> -->
    </div>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';
import { Dialog } from 'vant'
export default {
  //import引入的组件需要注入到对象中才能使用
  components: { Dialog },
  data() {
    //这里存放数据
    return {
      repairList: [
        {
          name: '紧急保修',
          imgSrc: require('../../../assets/svg/officeRoom.png'),
        },
        {
          name: '日常保修',
          imgSrc: require('../../../assets/svg/officeRoom.png'),
        },
      ],
    }
  },
  //监听属性 类似于data概念
  computed: {},
  //监控data中的数据变化
  watch: {},
  //方法集合
  methods: {
    toInfoPage(index) {
      console.log('index', index)

      if (!index) {
        const phoneNumber = '0000011111'
        const message = `紧急报修电话：<a href="tel:${phoneNumber}" style="color: #007FFF;">${phoneNumber}</a>`
        Dialog.alert({
          title: '温馨提示',
          message: message,
          showCancelButton: false,
          confirmButtonColor: '#646566',
        }).then(() => {})
      } else {
        this.$router.replace({
          path: 'dailyRepair',
        })
      }
    },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  beforeCreate() {}, //生命周期 - 创建之前
  beforeMount() {}, //生命周期 - 挂载之前
  beforeUpdate() {}, //生命周期 - 更新之前
  updated() {}, //生命周期 - 更新之后
  beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {}, //生命周期 - 销毁完成
  activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang="less" scoped>
//@import url(); 引入公共css类
.buildingRepair {
  display: flex;
  // flex-direction: column;
  // box-sizing: border-box;
  height: 100%;
  background-color: #f3f7fa;
  .content {
    display: flex;
    flex-direction: column;
    width: 100%;
    box-sizing: border-box;
    margin: 20px;
  }
  .card {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 10px;
    margin-bottom: 20px;
    height: 120px;
    box-sizing: border-box;
  }
  // .content {
  //   padding: 0 1rem;
  //   margin-top: 0.5rem;
  //   flex: 1;
  // }
  .btn {
    width: 100%;
    display: flex;
    justify-content: center;
    button {
      width: 45%;
      margin: 10px auto;
    }
  }
}
</style>
