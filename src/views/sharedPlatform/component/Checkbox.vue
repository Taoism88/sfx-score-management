<!--  -->
<template>
  <div class="checkbox">
    <div class="btn">
      <div class="cancle" @click="cancel">取消</div>
      <div class="confirm" @click="confirm">确定</div>
    </div>
    <CheckboxGroup v-model="result">
      <CellGroup>
        <Cell
          v-for="(item, index) in list"
          :key="item"
          clickable
          :title="item"
          @click="toggle(index)"
        >
          <template #right-icon>
            <Checkbox ref="checkboxes" shape="square" :name="item" />
          </template>
        </Cell>
      </CellGroup>
    </CheckboxGroup>
  </div>
</template>

<script>
// 这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
// 例如：import 《组件名称》 from '《组件路径》';
import { CheckboxGroup, Checkbox, CellGroup, Cell } from 'vant'

export default {
  name: 'CheckForm',

  // import引入的组件需要注入到对象中才能使用
  components: { CheckboxGroup, Checkbox, CellGroup, Cell },

  // 父组件传入子组件数据
  props: {
    list: {
      type: Array,
      default: () => [],
    },
  },

  // 格式化数据
  filters: {},

  data() {
    // 这里存放数据
    return {
      result: [],
    }
  },

  // 计算属性 类似于data概念
  computed: {},

  // 监控data中的数据变化
  watch: {},

  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},

  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},

  // 方法集合
  methods: {
    toggle(index) {
      this.$refs.checkboxes[index].toggle()
    },
    cancel() {
      this.$emit('cancel')
    },
    confirm() {
      const check = this.result.join(',')
      this.$emit('confirm', check)
    },
  },

  beforeCreate() {}, // 生命周期 - 创建之前
  beforeMount() {}, // 生命周期 - 挂载之前
  beforeUpdate() {}, // 生命周期 - 更新之前
  updated() {}, // 生命周期 - 更新之后
  beforeDestroy() {}, // 生命周期 - 销毁之前
  destroyed() {}, // 生命周期 - 销毁完成
  activated() {}, // 如果页面有keep-alive缓存功能，这个函数会触发
}
</script>

<style scoped lang="less">
/* 使用$符号可以标识一个变量;@import url(); 引入公共css类 */
.group {
  width: 100%;
  display: flex;
  flex-direction: column;

  .item {
    width: 100%;
    padding: 0.2rem;
    display: flex;
    flex-direction: row;
    align-content: space-between;
  }
}
.btn {
  display: flex;
  justify-content: space-between;
  align-content: center;
  font-size: 14px;
  height: 44px;
  div {
    margin: auto 0;
    padding: 0 16px;
  }

  .cancle {
    // padding: 0 16px;
    color: #969799;
  }
  .confirm {
    // padding: 0 16px;
    color: #576b95;
  }
}
</style>
