<template>
  <div class="addApply">
    <div class="content">
      <div>
        <van-sticky>
          <van-notice-bar left-icon="volume-o" text="请按照提示信息认真填写（固话申请）" />
        </van-sticky>
        <van-form validate-first ref="form">
          <van-field readonly required name="pickerDevice" v-model="form.name" label="姓名" placeholder="请输入姓名" />
          <van-field readonly required name="pickerDevice" v-model="form.dept" label="部门" />
          <van-field readonly required name="pickerDevice" v-model="form.workNumber" label="工号" placeholder="请输入工号" />
          <van-field required name="pickerDevice" v-model="form.phone" label="联系电话" placeholder="请输入手机号" right-icon="records" />
          <van-field required name="pickerDevice" v-model="form.politicStatus" placeholder="请输入政治面貌" label="政治面貌" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
          <van-field required name="pickerDevice" v-model="form.mountedPlaces" label="安装地点" placeholder="请输入安装地点" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
          <van-field required name="picker" v-model="form.mountedReason" label="申请事由" placeholder="请输入申请事由" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
        </van-form>
      </div>
      <div class="line" />
    </div>
    <div class="opt">
      <van-button block type="info" native-type="button" :loading="btnLoading" loading-text="加载中..." @click="submit">提交 </van-button>
    </div>
  </div>
</template>

<script>
  import {Toast} from 'vant'
  import DateFormat from '../../utils/dateformat'
  // import ForceSelectPerson from "../../components/ForceSelectPerson";
  import network from '../../utils/network'
  import routeTo from '../../utils/routeTo'
  import ImageUpload from '@/components/commom/ImageUpload'

  export default {
    name: 'Create',
    components: {ImageUpload},
    data() {
      return {
        btnLoading: false,
        form: {
          name: '',
          dept: '',
          workNumber: '',
          phone: '',
          politicStatus: '', //政治面貌
          mountedPlaces: '', //工作所在城市
          mountedReason: '', //事由
          fixphoneNumber: '待分配'
        },
        orgInfo: '',
        userId: ''
      }
    },
    created() {
      const a = JSON.parse(sessionStorage.getItem('lxInfo'))
      this.userId = JSON.parse(sessionStorage.getItem('userDetail')).userId
      this.orgInfo = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments
      this.form.dept = this.orgInfo[1].name
      const bb = []
      JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments.forEach((item) => {
        bb.push(item.name)
      })
      const obj = {
        name: a.name,
        dept: `${this.orgInfo[1].name}-${this.orgInfo[0].name}`,
        workNumber: a.employeeNumber,
        phone: a.mobilePhone.number
      }
      this.form = {...this.form, ...obj}
    },
    watch: {},
    methods: {
      submit() {
        const submitObj = {
          creatorCode: this.form.workNumber,
          dept: this.form.dept,
          userId: this.userId,
          stringMap: this.form
        }
        this.btnLoading = true
        const load = Toast.loading({
          message: '加载中...',
          forbidClick: true,
          loadingType: 'spinner'
        })
        this.$refs.form
          .validate()
          .then(() => {
            this.addOrEditForm(submitObj)
              .then((res) => {
                load.clear()
                this.btnLoading = false
                if (res.code === 200) {
                  Toast.success({
                    duration: 2000,
                    forbidClick: true,
                    message: res.msg + '，即将返回'
                  })
                  let params = {
                    _t: Number(new Date())
                  }
                  setTimeout(() => {
                    // routeTo({
                    //   level: 'firstRoute',
                    //   info: {
                    //     pageName: 'myIndex'
                    //   }
                    // })
                    this.$router.replace('/home')
                  }, 1000)
                } else {
                  Toast.fail({
                    duration: 2000,
                    forbidClick: true,
                    message: res.msg
                  })
                }
              })
              .catch(() => {
                load.clear()
                this.btnLoading = false
                Toast.fail({
                  duration: 1000,
                  forbidClick: true,
                  message: '系统故障，请联系信息化中心'
                })
              })
          })
          .catch(() => {
            this.btnLoading = false
            Toast.fail({
              duration: 1000,
              forbidClick: true,
              message: '请填写必填项'
            })
          })
      },
      arrayJoin(arr) {
        if (!arr) {
          return ''
        } else if (arr.length === 1) {
          return arr[0]
        } else {
          return arr.join(',')
        }
      },
      addOrEditForm(form) {
        return network.post('/system/phone/insert', form)
      }
    }
  }
</script>

<style lang="less" scoped>
  .addApply {
    margin: 0;
    padding: 0;
    height: 100vh;
    // overflow: hidden;
    display: flex;
    flex-direction: column;

    .content {
      height: calc(100% - 50px);
      overflow: scroll;
    }

    .promiseInfo {
      display: flex;
      flex-direction: column;
      margin: 10px;

      p {
        font-size: 14px;
        margin: 3px 0;
      }
    }

    .line {
      border: 2px dotted #eee;
      margin-bottom: 5px;
    }

    .opt {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      height: 50px;
      width: 96%;
    }

    ::v-deep .van-field__right-icon .van-icon {
      color: #7ba2fa !important;
    }
  }
</style>
