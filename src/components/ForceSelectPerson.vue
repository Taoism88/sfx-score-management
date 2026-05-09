<!--  -->
<template>
  <div class="forceSelectPerson">
    <div :class="['showTitleInfo', `titleInfo${objIndex}`]">
      {{ obj.title }}
    </div>
    <div class="showPersonInfo" v-if="obj.selectedPerson">
      {{ obj.selectedPerson }}
    </div>
    <div class="showPersonImg">
      <van-image
        width="48"
        height="48"
        :src="imgUrl"
        @click="addPerson(obj, objIndex)"
      />
    </div>
    <div class="line"></div>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';

export default {
  name: "ForceSelectPerson",

  //import引入的组件需要注入到对象中才能使用
  components: {},

  //父组件传入子组件数据
  props: {
    obj: {
      type: Object,
      default: () => {},
      required: true,
    },
    objIndex: {
      type: Number,
      default: () => 0,
      required: true,
    },
  },

  //格式化数据
  filters: {},

  data() {
    //这里存放数据
    return {
      imgUrl: require("../assets/images/addper.png"),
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
    addPerson(item, index) {
      this.$emit("addPerson", item, index);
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

<style scoped lang='less'>
/* 使用$符号可以标识一个变量;@import url(); 引入公共css类 */
.forceSelectPerson {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-bottom: 2px dotted #eee;
  font-size: 15px;
  width: 100%;
  overflow: hidden;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  .showTitleInfo {
    width: 100%;
    padding: 10px 20px;
    color: #fff;
    text-align: left;
  }
  .titleInfo0 {
    background-color: #c9dae1;
  }
  .titleInfo1 {
    background-color: #c9dae1;
  }
  .titleInfo2 {
    background-color: #c9dae1;
  }
  .titleInfo3 {
    background-color: #c9dae1;
  }
  .showPersonInfo {
  }
  .showPersonImg {
    margin: 5px 10px;
  }
}
</style>