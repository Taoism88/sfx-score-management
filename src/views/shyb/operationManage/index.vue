<!--  -->
<template>
  <div class="index">
    <div class="btnPart">
      <div
        v-for="(tab, index) in tabs"
        :key="index"
        class="btn"
        :class="{ active: activeTab === index }"
        @click="toggle(index, tab.key)"
      >
        {{ tab.name }}
      </div>
    </div>
    <div class="content">
      <div>
        <itemExtral v-show="!activeTab"></itemExtral>
        <!-- <div v-show="activeTab">12</div>
         -->
        <contentManage v-show="activeTab"></contentManage>
      </div>
    </div>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';
// import itemNum from '@/';
import { Toast } from "vant";
// import itemNum from "@/views/shyb/operationManage/component/itemNum.vue";
import itemExtral from "@/views/shyb/operationManage/component/itemExtral.vue";
// import OperationManagement from "@/views/shyb/operationManage/component/OperationManagement.vue";
import contentManage from "@/views/shyb/operationManage/component/contentManage.vue";

export default {
  name: "",

  //import引入的组件需要注入到对象中才能使用
  components: { itemExtral, contentManage },

  //父组件传入子组件数据
  props: {},

  //格式化数据
  filters: {},

  data() {
    //这里存放数据
    return {
      tabs: [
        {
          key: "external",
          name: "外部服务",
        },
        {
          key: "contentManage",
          name: "内容管理",
        },
      ],
      currentView: "",
      activeTab: 0,
    };
  },

  //计算属性 类似于data概念
  computed: {},

  //监控data中的数据变化
  watch: {},

  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},

  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},

  //方法集合
  methods: {
    toggle(i, key) {
      (this.activeTab = i), (this.currentView = key);
    },
  },

  beforeCreate() {}, //生命周期 - 创建之前
  beforeMount() {}, //生命周期 - 挂载之前
  beforeUpdate() {}, //生命周期 - 更新之前
  updated() {}, //生命周期 - 更新之后
  beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {}, //生命周期 - 销毁完成
  activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
};
</script>

<style scoped lang="less">
/* 使用$符号可以标识一个变量;@import url(); 引入公共css类 */
.index {
  width: 100%;
  height: 100%;
  overflow: scroll;
  background-image: url("../../../assets/images/operaManageBg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  // height: calc(100vh - 44px);

  .btnPart {
    height: 56px;
    padding: auto 0;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    font-size: 16px;
    color: #ffffff;
    font-weight: 500;
    .btn {
      align-self: center;
      text-align: center;
      height: 36px;
      line-height: 36px;
      width: 152px;
    }
    .active {
      // background-color: #00B6FF;
      background-image: linear-gradient(270deg, #00b6ff 0%, #007fff 100%);
      border-radius: 8px;
    }
  }
}
</style>
