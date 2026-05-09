<!--  -->
<template>
  <div class="approveCommit">
    <div class="content">
      <FormView
        :form-list="formList"
        :form-construction="true"
        @onConfirm="onConfirm"
      />
    </div>
    <div class="btn">
      <Button type="default" round @click="backToMenu"> 返回 </Button>
      <Button type="info" round @click="next"> 提交 </Button>
    </div>
  </div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';
import { Form, Field, Popup, Picker, Stepper, Button, Notify } from 'vant'
import FormView from '../component/Form.vue'
import AddItem from '../component/AddItem.vue'
import { getFormValue, setFormValue } from '../../../utils/formMethod.js'
import { mapState } from 'vuex'
// import { startTask } from '../../../api/shared.js'
import { nextTask } from '../../../api/shared.js'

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
    AddItem,
  },
  data() {
    //这里存放数据
    return {
      itemData: [],
      form: {},
      formList: [
        {
          field: 'applicationReason',
          label: '分配意见',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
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
              maxDate: new Date(2030, 12, 31),
            },
          },
        },
        {
          field: 'applicationReason',
          label: '办公条件配备',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
          },
        },
        {
          field: 'applicationReason',
          label: '行政处意见',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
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
    getTime() {
      const { usageTime } = this.$route.query
      const foemvalue = {
        // usageTime: usageTime.split('-'),
        usageTime,
      }
      setFormValue(this.formList, foemvalue)
    },

    onConfirm(val, item) {
      item.config.value = ''
      item.config.popShow.show = false
      if (item.config.popShow.type === 'UserSearcher') {
        console.log('UserSearcher', val, item)
        item.config.value = `${val[0].nickName}${val[0].userName}`
      } else if (item.config.popShow.type === 'Calendar') {
        console.log('Calendar', val, item)
        const [start, end] = val
        item.config.value = `${this.formatDate(start)} - ${this.formatDate(
          end
        )}`
      }
    },

    formatDate(date) {
      // return `${date.getMonth() + 1}/${date.getDate()}`
      return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
    },

    async next() {
      const formInformation = getFormValue(this.formList)
      const [start, end] = formInformation['usageTime'].split('-')
      const { cid, id } = this.$route.query

      const path = this.$route.path.replace('/', '')
      const submitData = {
        ...formInformation,
        usageStartTime: start,
        usageEndTime: end,
      }
      const data = {
        cid,
        comment: submitData,
        taskMap: {
          approve: true,
        }, // 同意true，驳回false
      }

      const res = await nextTask(data)
      const msg = res.code === 200 ? '提交成功' : '提交失败'
      Notify({ type: 'success', message: msg, duration: 2000 })

      if (res.code === 200) {
        this.$router.replace('/searchPage')
      }
    },
    backToMenu() {
      this.$router.go(-1)
    },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getTime()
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
.approveCommit {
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
    .addItem {
      margin-top: 12px;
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
