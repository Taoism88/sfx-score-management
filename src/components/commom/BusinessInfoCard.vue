<!--  -->
<template>
  <div class="businessInfoCard">
    <div class="case_info_detail" v-for="item in businessInfoDataComputed">
      <div v-if="item.key == '周报内容'">{{ item.key }}: <span v-html="item.value" style="color: red"></span></div>
      <div v-else>{{ item.key }}: {{ item.value }}</div>
    </div>
  </div>
</template>

<script>
  //这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
  //例如：import 《组件名称》 from '《组件路径》';

  export default {
    name: 'businessInfoCard',

    //import引入的组件需要注入到对象中才能使用
    components: {},

    //父组件传入子组件数据
    props: {
      businessInfoData: {
        type: Array,
        default: () => []
      }
    },
    computed: {
      businessInfoDataComputed() {
        this.businessInfoData.map((item) => {
          if (item.key == '性别') {
            if (item.value == '1' || item.value == '2') {
              item.value = item.value == '1' ? '男' : '女'
            } else {
              item.value = item.value
            }
          }
          if (item.key == '是否结婚') {
            item.value = item.value == '1' ? '是' : '否'
          }
          if (item.key == '在沪名下是否有房产') {
            item.value = item.value == '1' ? '是' : '否'
          }
          if (item.key == '是否福利房') {
            item.value = item.value == '1' ? '是' : '否'
          }
          if (item.key == '本人在沪名下是否有房产') {
            item.value = item.value == '1' ? '是' : '否'
          }
          if (item.key == '类型') {
            item.value = item.value == '1' ? '工会办公室' : '工会'
          }
          if (item.key == '周报类型') {
            item.value = this.getPaperTypeName(item.value)
          }
        })
        return this.businessInfoData
      }
    },
    methods: {
      getPaperTypeName(type) {
        switch (type) {
          case 'superior_meeting': {
            return '上级会议'
          }
          case 'parent_file': {
            return '上级文件'
          }
          case 'main_activity': {
            return '主要活动'
          }
          case 'work_dynamics': {
            return '部门动态'
          }
          case 'issuing_information': {
            return '签发文件'
          }
          case 'main_information': {
            return '主要信息'
          }
          default: {
            break
          }
        }
      }
    }
  }
</script>

<style scoped lang="less">
  /* 使用$符号可以标识一个变量;@import url(); 引入公共css类 */
  .case_info_detail {
    margin-left: 8px;
    color: rgb(78, 78, 78);
    font-size: 14px;
    line-height: 21px;
    text-align: left;
  }
</style>
