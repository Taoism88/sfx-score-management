<!--  -->
<template>
  <div class="dailyRepair">
    <div class="content">
      <Form ref="form" class="basicInfo">
        <Field readonly v-model="form.name" label="申请人" />
        <Field readonly v-model="form.dept" label="申请部门" />
        <Field readonly v-model="form.date" label="申请日期" />
      </Form>
      <FormView
        :form-list="formList"
        :form-construction="true"
        @onConfirm="onConfirm"
      />
      <div class="upload">
        <div>上传图片</div>

        <Uploader
          :after-read="afterRead"
          :before-delete="beforeDelete"
          v-model="infoData"
        >
        </Uploader>
      </div>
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
import { Form, Field, Button, Uploader, Toast } from 'vant'
import FormView from '../component/Form.vue'
import { getFormValue } from '../../../utils/formMethod.js'
import { mapState } from 'vuex'
import { startTask, fileUpload } from '../../../api/shared.js'

export default {
  //import引入的组件需要注入到对象中才能使用
  components: {
    Form,
    Field,
    FormView,
    Button,
    Uploader,
  },
  data() {
    //这里存放数据
    return {
      infoData: [],
      fileList: [],
      itemData: [],
      form: {},
      formList: [
        {
          field: 'repairLocation',
          label: '报修地点',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
          },
        },
        {
          field: 'repairDesc',
          label: '描述',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
          },
        },
        // {
        //   field: 'deptHead',
        //   label: '申请部门/单位负责人',
        //   config: {
        //     show: true,
        //     placeholder: '请输入',
        //     required: false,
        //     value: '',
        //     popShow: {
        //       show: false,
        //       type: 'UserSearcher',
        //       position: 'bottom',
        //       showToolbar: true,
        //     },
        //   },
        // },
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
    beforeDelete(file, detail) {
      this.fileList.splice(detail.index, 1)
      this.infoData.splice(detail.index, 1)
    },
    afterRead(file) {
      let fd = new FormData()
      fd.append('multipartFiles', file.file)
      fd.append('userId', this.basicInfo.userName)
      let config = {
        headers: {
          //添加请求头
          'Content-Type': 'multipart/form-data',
        },
      }
      fileUpload(fd, config)
        .then((res) => {
          if (res.code == 200) {
            this.fileList.push(res.data[0])
            Toast('上传文件成功')
          }
        })
        .catch((reason) => {
          fileList.forEach((item) => {
            item.status = 'done'
            item.message = '上传失败'
          })
        })
    },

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
      if (item.config.popShow.type === 'UserSearcher') {
        console.log('UserSearcher', val, item)
        item.config.value = `${val[0].nickName}${val[0].userName}`
      }
    },

    formatDate(date) {
      // return `${date.getMonth() + 1}/${date.getDate()}`
      return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
    },

    next() {
      const formInformation = getFormValue(this.formList)
      const path = this.$route.path.replace('/', '')
      const submitData = {
        ...formInformation,
        itemForm: this.itemData,
      }
      const data = {
        applyType: path,
        attachment: this.fileList,
        applyInfo: submitData,
        // taskMap: {
        //   //审批人
        //   deptHead: submitData['deptHead'].match(/\d+$/)[0],
        // },
      }
      console.log('-----------', this.fileList)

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
.dailyRepair {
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
    .upload {
      background-color: #ffffff;
      padding: 0 1rem;
      margin-top: 0.5rem;
      color: #646566;
      font-size: 14px;
      line-height: 36px;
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
