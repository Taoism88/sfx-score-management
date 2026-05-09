<template>
  <div class="addApply">
    <div class="content">
      <div>
        <van-sticky>
          <van-notice-bar left-icon="volume-o" text="请按照提示信息认真填写（慰问金发放及困难补助金申请）" />
        </van-sticky>
        <van-form validate-first ref="form">
          <van-field readonly required name="pickerDevice" v-model="form.name" label="申请人" />
          <van-field readonly required name="pickerDevice" v-model="form.dept" label="申请人部门" />
          <van-field readonly required name="pickerDevice" v-model="form.workNumber" label="工号" placeholder="请输入工号" />
          <van-field required name="pickerDevice" v-model="form.phone" label="联系电话" placeholder="请输入手机号" right-icon="records" />
          <van-field
            name="picker"
            required
            clickable
            readonly
            v-model="form.sealApplyTime"
            label="申请日期"
            right-icon="arrow-down"
            placeholder="请选择申请日期"
            @click="showApplyTime = true"
            :rules="[{required: true, trigger: 'onChange'}]"
          />
          <van-field required name="pickerDevice" v-model="form.sealCount" label="申请金额" placeholder="请输入申请金额" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
          <van-field required name="pickerDevice" v-model="form.sealCount" label="慰问对象" placeholder="请输入慰问对象" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
          <van-field
            required
            name="picker"
            v-model="form.sealApplyReason"
            label="慰问原因"
            placeholder="请输入慰问原因"
            type="textarea"
            :rules="[{required: true, trigger: 'onBlur'}]"
            right-icon="records"
            rows="2"
            maxlength="200"
            show-word-limit
          />
        </van-form>
      </div>
      <div class="line" />
    </div>
    <div class="opt">
      <van-button block type="info" native-type="button" :loading="btnLoading" loading-text="加载中..." @click="submit">提交 </van-button>
    </div>
    <van-popup v-model="showApplyTime" position="bottom">
      <van-datetime-picker type="date" v-model="currentDate" :min-date="minDate" :max-date="maxDate" title="计划返回时间" @confirm="onConfirmApplyTime" @cancel="showApplyTime = false" />
    </van-popup>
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
          sealCount: '', //工作所在城市
          sealApplyReason: '', //事由
          fixphoneNumber: '待分配',
          sealName: '工会办公室',
          sealApplyTime: DateFormat('YYYY-mm-dd', new Date())
        },
        orgInfo: '',
        userId: '',
        showApplyTime: false,
        minDate: new Date(2020, 0, 1),
        maxDate: new Date(2030, 12, 30),
        currentDate: new Date()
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
      addOrEditForm(form) {
        return network.post('/system/phone/insert', form)
      },
      onConfirmApplyTime(value) {
        if (!value) return
        this.form.sealApplyTime = DateFormat('YYYY-mm-dd', value)
        this.showApplyTime = false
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
