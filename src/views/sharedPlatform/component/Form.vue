<comment>
formConstruction: 控制label是上下结构还是左右结构
</comment>
<template>
  <div class="form">
    <CellGroup
      v-for="(item, index) in formList"
      :key="index"
      :border="item.border"
    >
      <div class="filedRow">
        <Field
          v-if="item.config.show && formConstruction"
          :label="item.label"
          :required="item.config.required"
          label-width="100%"
          :border="false"
          label-class="labelStyle"
        />
        <Field
          v-if="item.config.show && !item.config.checkboxList"
          v-model="item.config.value"
          rows="1"
          center
          :type="item.config.type ? item.config.type : 'text'"
          :label="formConstruction ? '' : item.label"
          :required="formConstruction ? false : item.config.required"
          :autosize="true"
          :label-width="
            item.config.labelWidth ? item.config.labelWidth : '8.2em'
          "
          :label-align="
            item.config.labelAlign ? item.config.labelAlign : 'right'
          "
          :readonly="item.config.readonly ? item.config.readonly : false"
          :border="false"
          :placeholder="item.config.placeholder"
          :input-align="item.inputAlign ? item.inputAlign : 'left'"
          :colon="true"
          clearable
          @click-input="
            inputClick(item.config.popShow ? clickInput(item) : () => {})
          "
        />
        <Field v-if="item.config.checkboxList">
          <template #input>
            <CheckboxGroup v-model="item.config.value" direction="horizontal">
              <Checkbox
                v-for="checkbox in item.config.checkboxList"
                :key="checkbox"
                :name="checkbox"
                shape="shape"
              >
                {{ checkbox }}
              </Checkbox>
            </CheckboxGroup>
          </template>
        </Field>
        <!-- <div v-if="item.rightIcon" class="iconShow">
          <SvgIcon class="svgIcon" type="thanatosbj_right11" />
        </div> -->
      </div>
      <div>
        <PopShow
          v-if="item.config.popShow"
          :pop-show="item.config.popShow"
          @onConfirm="onConfirm($event, item)"
          @onCancel="onCancel($event, item)"
          @onChange="onChange($event, item)"
        />
      </div>
    </CellGroup>
  </div>
</template>

<script>
// 这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
// 例如：import 《组件名称》 from '《组件路径》';
import { CellGroup, Field, CheckboxGroup, Checkbox } from 'vant'
// import SvgIcon from '../__svgIcon.vue'
import PopShow from './PopShow.vue'
// import dateFormat from '../../utils/dateformat'

export default {
  name: 'Form',

  // import引入的组件需要注入到对象中才能使用
  components: {
    Field,
    CellGroup,
    PopShow,
    CheckboxGroup,
    Checkbox,
  },

  // 父组件传入子组件数据
  props: {
    formList: {
      type: Array,
      default: () => [],
    },
    formConstruction: {
      type: Boolean,
      default: () => false,
    },
  },

  // 格式化数据
  filters: {},

  data() {
    // 这里存放数据
    return {}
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
    inputClick(inputClick, item) {
      if (inputClick) {
        inputClick(item)
      }
    },
    onConfirm(val, item) {
      this.$emit('onConfirm', val, item)
    },
    onCancel(val, item) {
      item.config.popShow.show = false
    },
    onChange(val, item) {
      console.log(item)
    },
    clickInput(item) {
      item.config.popShow.show = true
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
.labelRight {
  text-align: right;
  margin: 1rem;
  background-color: #fff;
  color: #185adb;
}
.van-cell {
  padding: 5px 0 0 18px;
}
//.filedRow {
//  position: relative;
//  display: flex;
//  flex-direction: row;
//  align-items: center;
//  span {
//    width: 5%;
//    text-align: right;
//    font-size: 1rem;
//  }
//  .iconShow {
//    margin-right:1rem;
//    .svgIcon{
//        width: 1rem;
//        height:1rem;
//    }
//  }
//}
</style>
