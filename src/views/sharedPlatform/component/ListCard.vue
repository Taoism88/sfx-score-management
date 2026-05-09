<template>
  <div class="listCard">
    <div class="card" @click="toApply">
      <div class="top">
        <span class="title">
          {{ data.title }}
        </span>
        <span class="info">
          {{ data.status }}
        </span>
      </div>
      <div class="field">
        <div>
          <span>申请编号：{{ data.id }}</span>
        </div>
        <div>
          <span>申请人：{{ data.applicant }}</span>
        </div>
        <div>
          <span>申请时间：{{ data.applyTime }}</span>
        </div>
        <div>
          {{ data.processName }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ListCard',
  props: {
    data: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {}
  },
  // 监听属性 类似于data概念
  computed: {},
  // 监控data中的数据变化
  watch: {},
  // 方法集合
  methods: {
    toApply() {
      this.$emit('apply')
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  beforeCreate() {}, // 生命周期 - 创建之前
  beforeMount() {}, // 生命周期 - 挂载之前
  beforeUpdate() {}, // 生命周期 - 更新之前
  updated() {}, // 生命周期 - 更新之后
  beforeDestroy() {}, // 生命周期 - 销毁之前
  destroyed() {}, // 生命周期 - 销毁完成
  activated() {}, // 如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang="less" scoped>
.listCard {
  display: flex;
  justify-content: center;
  // padding: 0 1rem;
  .card {
    width: 80%;
    border-radius: 8px;
    margin-top: 15px;
    box-shadow: 0 0 8px #e2e2e2;
    background: #fff;
    padding: 10px 13px 10px 21px;
    .top {
      display: flex;
      justify-content: space-between;
      .title {
        font-size: 16px;
        font-weight: bold;
      }
      .info {
        font-size: 12px;
        color: #fff;
        background-color: #1a88fb;
        padding: 2px 7px;
      }
    }
    .field {
      font-size: 12px;
      margin-top: 10px;
    }
    div {
      margin-top: 3px;
    }
  }
}
</style>
