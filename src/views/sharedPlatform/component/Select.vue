<!--  -->
<template>
  <div class="">
    <van-field
      v-model="position_main_name"
      readonly
      name="position_main_name"
      label="学生列表"
      placeholder="点击选择学生，可多选！"
      required
      @click="showStudentSelectPicker = true"
      :rules="[
        {
          required: true,
          message: '请选择学生！',
        },
      ]"
    />
    <van-popup
      round
      v-model:show="showStudentSelectPicker"
      position="bottom"
      :style="{ height: '50%' }"
    >
      <van-picker
        :columns="studentList"
        value-key="name"
        item-height="56px"
        @confirm="onConfirm"
        @cancel="showStudentSelectPicker = false"
      >
        <template #option="option">
          <div style="width: 100%">
            <van-checkbox-group
              v-model="studentGroupChecked"
              style="display: inline-block; margin-left: 130px"
            >
              <van-checkbox :name="option.name" shape="square">{{
                option.name
              }}</van-checkbox>
            </van-checkbox-group>
          </div>
        </template>
      </van-picker>
    </van-popup>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';

export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    //这里存放数据
    return {}
  },
  //监听属性 类似于data概念
  computed: {},
  //监控data中的数据变化
  watch: {},
  //方法集合
  methods: {},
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
<style lang="" scoped>
//@import url(); 引入公共css类
</style>
