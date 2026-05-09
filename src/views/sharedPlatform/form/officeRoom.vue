<!--  -->
<template>
  <div class="officeRoom">
    <div class="content">
      <Form ref="form" class="basicInfo">
        <Field readonly v-model="form.name" label="申请人" />
        <Field readonly v-model="form.dept" label="申请单位" />
        <Field readonly v-model="form.date" label="申请日期" />
      </Form>
      <FormView
        :form-list="formList"
        :form-construction="true"
        @onConfirm="onConfirm"
      />
    </div>

    <div class="btn">
      <Button type="default" round @click="backToMenu"> 返回 </Button>
      <Button type="info" round @click="next"> 下一步 </Button>
    </div>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';
import { Form, Field, Popup, Picker, Stepper, Button, Notify } from 'vant'
import FormView from '../component/Form.vue'
import { getFormValue } from '../../../utils/formMethod.js'
import { mapState } from 'vuex'
import { startTask } from '../../../api/shared.js'

export default {
  //import引入的组件需要注入到对象中才能使用
  components: {
    Form,
    Field,
    Popup,
    Picker,
    Stepper,
    FormView,
    Button,
  },
  data() {
    //这里存放数据
    return {
      form: {},
      formList: [
        {
          field: 'roomNo',
          label: '申请房间',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
          },
        },
        {
          field: 'officeStaffCount',
          label: '办公人数',
          config: {
            show: true,
            placeholder: '请输入',
            required: true,
            value: '',
          },
        },

        {
          field: 'usagePurpose',
          label: '用途',
          config: {
            show: false,
            placeholder: '请输入',
            required: true,
            value: '',
          },
        },
        {
          field: 'usageTime',
          label: '使用时间',
          config: {
            show: true,
            placeholder: '点击选择时间',
            readonly: true,
            value: '',
            popShow: {
              show: false,
              height: '60%',
              type: 'Calendar',
              position: 'bottom',
              showToolbar: true,
              dateType: 'range',
              // minDate: new Date(2000, 0, 1),
              maxDate: new Date(2030, 12, 31),
            },
          },
        },
        {
          field: 'tel',
          label: '联系电话',
          config: {
            show: true,
            placeholder: '请输入',
            required: true,
            value: '',
          },
        },
        {
          field: 'deptHead',
          label: '申请部门/单位负责人',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            readonly: true,
            value: '',
            popShow: {
              show: false,
              type: 'UserSearcher',
              position: 'bottom',
              showToolbar: true,
            },
          },
        },
      ],
    }
  },
  //监听属性 类似于data概念
  computed: {
    ...mapState(['basicInfo']),
  },
  //监控data中的数据变化
  watch: {},
  //方法集合
  methods: {
    getBasicInfo() {
      this.form = {
        name: this.basicInfo.nickName || '',
        userName: this.basicInfo.userName || '',
        dept: this.basicInfo.dept?.deptName || '',
        date: `${new Date().toISOString().split('T')[0]}`,
      }
    },
    onConfirm(val, item) {
      item.config.value = ''
      item.config.popShow.show = false
      if (item.config.popShow.type === 'Picker') {
        item.config.value = val
      } else if (item.config.popShow.type === 'Calendar') {
        console.log('Calendar', val, item)
        const [start, end] = val
        item.config.value = `${this.formatDate(start)} - ${this.formatDate(
          end
        )}`
      } else if (item.config.popShow.type === 'UserSearcher') {
        console.log('UserSearcher', val, item)
        item.config.value = `${val[0].nickName}${val[0].userName}`
      }
    },

    formatDate(date) {
      return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
    },

    next() {
      const formInformation = getFormValue(this.formList)
      const [start, end] = formInformation['usageTime'].split('-')
      console.log('=================', start, end)

      const path = this.$route.path.replace('/', '')
      const submitData = {
        ...this.form,
        ...formInformation,
        usageStartTime: start,
        usageEndTime: end,
      }
      const data = {
        applyType: path,
        attachment: [],
        applyInfo: submitData,
        taskMap: {
          //审批人
          deptHead: submitData['deptHead'].match(/\d+$/)[0],
          // deptLeader: submitData['deptLeader'].match(/\d+$/)[0],
        },
      }
      startTask(data).then((res) => {
        const msg = res.code === 200 ? '成功提交' : '提交失败'
        if (res.code === 200) {
          this.$router.replace('/home')
        }
        Notify({ type: 'success', message: msg, duration: 2000 })
      })
    },
    backToMenu() {
      this.$router.replace('/myTask')
    },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getBasicInfo()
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
<style lang="less" scoped>
//@import url(); 引入公共css类
.officeRoom {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100%;
  background-color: #f3f7fa;
  .content {
    padding: 0 1rem;
    margin-top: 0.5rem;
    flex: 1;
    .basicInfo {
      margin-bottom: 12px;
    }
  }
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
