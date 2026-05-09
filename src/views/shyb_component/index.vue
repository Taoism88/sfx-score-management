<!--  -->
<template>
  <div class="componentIndex">
    <div class="title">
      <div class="titleLeft"></div>
      <div class="titleRight">
        <div class="titleRightTop">企业级用户体验标准化设计规范 V1.0</div>
        <div class="titleRightBottom">面向员工的移动端应用 <span>员工App端</span></div>
      </div>
    </div>
    <div class="content">
      <div class="contentTitle">基础组件</div>
      <div class="contentComponent">
        <div v-for="(item, index) in componentsArray" :key="index">
          <div class="contentComponentItem" @click="toPath(item)">
            {{ item.name }}
            <svg viewBox="0 0 1024 1024" class="contentComponentItemRight">
              <path fill="#B6C3D2" d="M601.1 556.5L333.8 289.3c-24.5-24.5-24.5-64.6 0-89.1s64.6-24.5 89.1 0l267.3 267.3c24.5 24.5 24.5 64.6 0 89.1-24.5 24.4-64.6 24.4-89.1-.1z"></path>
              <path fill="#B6C3D2" d="M690.2 556.5L422.9 823.8c-24.5 24.5-64.6 24.5-89.1 0s-24.5-64.6 0-89.1l267.3-267.3c24.5-24.5 64.6-24.5 89.1 0 24.5 24.6 24.5 64.6 0 89.1z"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  //这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
  //例如：import 《组件名称》 from '《组件路径》';

  export default {
    name: '',

    //import引入的组件需要注入到对象中才能使用
    components: {},

    //父组件传入子组件数据
    props: {},

    //格式化数据
    filters: {},

    data() {
      //这里存放数据
      return {
        componentsArray: [
          {
            index: 0,
            name: '输入框',
            path: '/componentInput'
          },
          {
            index: 1,
            name: '选中列表',
            path: ''
          },
          {
            index: 2,
            name: '附件上传',
            path: ''
          },
          {
            index: 3,
            name: '选项卡',
            path: ''
          },
          {
            index: 4,
            name: '选框',
            path: ''
          },
          {
            index: 5,
            name: '按钮',
            path: ''
          },
          {
            index: 6,
            name: '步骤条',
            path: ''
          },
          {
            index: 7,
            name: '对话框',
            path: ''
          },
          {
            index: 8,
            name: '标签',
            path: ''
          },
          {
            index: 9,
            name: '全局提示',
            path: ''
          }
        ]
      }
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
      toPath(item, index) {
        this.$router.push(item.path)
      }
    },

    beforeCreate() {}, //生命周期 - 创建之前
    beforeMount() {}, //生命周期 - 挂载之前
    beforeUpdate() {}, //生命周期 - 更新之前
    updated() {}, //生命周期 - 更新之后
    beforeDestroy() {}, //生命周期 - 销毁之前
    destroyed() {}, //生命周期 - 销毁完成
    activated() {} //如果页面有keep-alive缓存功能，这个函数会触发
  }
</script>

<style scoped lang="less">
  /* 使用$符号可以标识一个变量;@import url(); 引入公共css类 */
  .componentIndex {
    height: 100%;
    width: 100%;
    overflow: hidden;
    box-sizing: border-box;
    background-color: #f7f8fa;
    position: relative;
    .title {
      margin: 10px;
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: center;
      .titleLeft {
        width: 10px;
        height: 100px;
        background-color: #c5a16a;
      }
      .titleRight {
        padding: 10px;
        height: 100px;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        .titleRightTop {
          font-family: SourceHanSansCN-Regular;
          font-size: 20px;
          color: #333333;
          font-weight: 550;
        }
        .titleRightBottom {
          font-family: SourceHanSansCN-Regular;
          font-size: 16px;
          color: #adb3bf;
          font-weight: 400;
          span {
            color: #fff;
            background: #cba061;
            font-family: SourceHanSansCN-Regular;
            color: #ffffff;
            text-align: center;
            font-weight: 400;
            padding: 3px;
          }
        }
      }
    }
    .content {
      position: absolute;
      top: 120px;
      bottom: 10px;
      height: calc(100% - 130px);
      width: 100%;
      overflow: scroll;
      .contentTitle {
        margin: 24px 16px 8px 16px;
        color: #8b8c8e;
        font-size: 16px;
      }
      .contentComponent {
        margin: 24px 16px 8px 16px;
        font-size: 16px;
        // padding: 10px;
        position: relative;
        display: flex;
        flex-direction: column;
        .contentComponentItem {
          margin-bottom: 12px;
          padding: 0 20px;
          color: #34495e;
          font-weight: 600;
          font-size: 14px;
          line-height: 40px;
          height: 40px;
          background-color: #fff;
          border-radius: 99px;
          transition: opacity 0.3s;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .contentComponentItemRight {
            width: 16px;
            height: 16px;
          }
        }
      }
    }
  }
</style>
