<template>
  <div class="addApply">
    <div class="content">
      <div>
        <van-sticky>
          <van-notice-bar left-icon="volume-o" text="请按照提示信息认真填写（移动号码申请）" />
        </van-sticky>
        <van-form validate-first ref="form">
          <van-field readonly required name="pickerDevice" v-model="form.name" label="姓名" placeholder="请输入姓名" />
          <van-field readonly required name="pickerDevice" v-model="form.dept" label="部门" />
          <van-field readonly required name="pickerDevice" v-model="form.workNumber" label="工号" placeholder="请输入工号" />
          <van-field required name="pickerDevice" v-model="form.phone" label="联系电话" placeholder="请输入手机号" right-icon="records" />
          <van-field
            required
            name="pickerDevice"
            v-model="form.gender"
            label="性别"
            placeholder="请选择性别"
            readonly
            :rules="[{required: true, trigger: 'onBlur'}]"
            right-icon="arrow-down"
            @click="showSex = true"
          />
          <van-field required name="pickerDevice" v-model="form.idCard" label="身份证号码" placeholder="请输入身份证号码" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
          <van-field
            required
            name="pickerDevice"
            v-model="form.jobCategory"
            label="工作性质"
            placeholder="请选择工作性质"
            readonly
            :rules="[{required: true, trigger: 'onBlur'}]"
            right-icon="arrow-down"
            @click="showJobCategory = true"
          />
          <van-field required name=" pickerDevice" v-model="form.reason" label="申请理由" placeholder="请输入申请理由" :rules="[{required: true, trigger: 'onBlur'}]" right-icon="records" />
          <van-field
            required
            clickable
            readonly
            name="picker"
            v-model="form.applyDate"
            label="申请日期"
            placeholder="请选择申请日期"
            right-icon="arrow-down"
            @click="showApplyDate = true"
            :rules="[{required: true, trigger: 'onChange'}]"
          />
          <van-field
            required
            clickable
            readonly
            name="picker"
            v-model="form.businessTerm"
            label="业务期限"
            placeholder="请选择业务期限"
            right-icon="arrow-down"
            @click="showBusinessTerm = true"
            :rules="[{required: true, trigger: 'onChange'}]"
          />
        </van-form>
      </div>
      <div class="line" />
    </div>
    <div class="opt">
      <van-button block type="info" native-type="button" :loading="btnLoading" loading-text="加载中..." @click="submit">提交 </van-button>
    </div>
    <van-popup v-model="showApplyDate" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="请选择申请日期"
        :formatter="formatter"
        @confirm="onConfirmApplyDate"
        @cancel="showApplyDate = false"
      />
    </van-popup>
    <van-popup v-model="showBusinessTerm" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="请选择业务期限"
        :formatter="formatter"
        @confirm="onConfirmBusinessTerm"
        @cancel="showBusinessTerm = false"
      />
    </van-popup>
    <van-popup v-model="showJobCategory" position="bottom">
      <van-picker title="请选择工作性质" show-toolbar :columns="columnsJobCategory" :columns-num="2" @confirm="onConfirmJobCategory" @cancel="showJobCategory = false" />
    </van-popup>
    <van-popup v-model="showSex" position="bottom">
      <van-picker title="请选择性别" show-toolbar :columns="columnsSex" :columns-num="2" @confirm="onConfirmSex" @cancel="showSex = false" />
    </van-popup>
  </div>
</template>

<script>
  import {Toast} from 'vant'
  import DateFormat from '../../utils/dateformat'
  import network from '../../utils/network'
  import routeTo from '../../utils/routeTo'
  import ImageUpload from '@/components/commom/ImageUpload'

  export default {
    name: 'Create',
    components: {ImageUpload},
    data() {
      return {
        btnLoading: false,
        showApplyDate: false,
        showBusinessTerm: false,
        form: {
          name: '',
          dept: '',
          workNumber: '',
          phone: '',
          gender: '', //性别
          idCard: '', //身份证
          jobCategory: '', //工作性质
          reason: '', //申请原因
          applyDate: '', //申请日期
          businessTerm: '' //业务极限
        },
        minDate: new Date(2020, 0, 1),
        maxDate: new Date(2030, 12, 30),
        currentDate: new Date(),
        orgInfo: '',
        columnsJobCategory: ['正式员工', '借调', '返聘', '其他'],
        columnsSex: ['男', '女'],
        showJobCategory: false,
        showSex: false,
        userId: ''
      }
    },
    created() {
      const a = JSON.parse(sessionStorage.getItem('lxInfo'))
      this.orgInfo = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments
      this.userId = JSON.parse(sessionStorage.getItem('userDetail')).userId
      const bb = []
      JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments.forEach((item) => {
        bb.push(item.name)
      })
      const obj = {
        name: a.name,
        dept: `${this.orgInfo[1].name}`,
        workNumber: a.employeeNumber,
        phone: a.mobilePhone.number
      }
      this.form = {...this.form, ...obj}
    },
    watch: {},
    methods: {
      onConfirmApplyDate(value) {
        if (!value) return
        this.form.applyDate = DateFormat('YYYY-mm-dd', value)
        this.showApplyDate = false
      },
      onConfirmBusinessTerm(value) {
        if (!value) return
        this.form.businessTerm = DateFormat('YYYY-mm-dd', value)
        this.showBusinessTerm = false
      },
      submit() {
        this.btnLoading = true
        const load = Toast.loading({
          message: '加载中...',
          forbidClick: true,
          loadingType: 'spinner'
        })
        const submitObj = {
          creatorCode: this.form.workNumber,
          dept: this.form.dept,
          userId: this.userId,
          stringMap: this.form
        }
        this.$refs.form
          .validate()
          .then(() => {
            if (this.testPhone(this.form.phone)) {
              if (this.testIdCard(this.form.idCard)) {
                network.post('/sh/mobile/insert', submitObj).then((res) => {
                  load.clear()
                  this.btnLoading = false
                  if (res.code === 200) {
                    Toast.success({
                      duration: 2000,
                      forbidClick: true,
                      message: res.msg + '，即将返回'
                    })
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
              } else {
                this.btnLoading = false
                Toast.fail({
                  duration: 1000,
                  forbidClick: true,
                  message: '请填写正确的身份证号码'
                })
              }
            } else {
              this.btnLoading = false
              Toast.fail({
                duration: 1000,
                forbidClick: true,
                message: '请填写正确的手机号码'
              })
            }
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
      formatter(type, val) {
        if (type === 'year') {
          return val + '年'
        }
        if (type === 'month') {
          return val + '月'
        }
        if (type === 'day') {
          return val + '日'
        }
        return val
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
      testPhone(num) {
        return /^(?:(?:\+|00)86)?1(?:(?:3[\d])|(?:4[5-79])|(?:5[0-35-9])|(?:6[5-7])|(?:7[0-8])|(?:8[\d])|(?:9[1589]))\d{8}$/.test(num)
      },
      testIdCard(num) {
        return /^\d{6}((((((19|20)\d{2})(0[13-9]|1[012])(0[1-9]|[12]\d|30))|(((19|20)\d{2})(0[13578]|1[02])31)|((19|20)\d{2})02(0[1-9]|1\d|2[0-8])|((((19|20)([13579][26]|[2468][048]|0[48]))|(2000))0229))\d{3})|((((\d{2})(0[13-9]|1[012])(0[1-9]|[12]\d|30))|((\d{2})(0[13578]|1[02])31)|((\d{2})02(0[1-9]|1\d|2[0-8]))|(([13579][26]|[2468][048]|0[048])0229))\d{2}))(\d|X|x)$/.test(
          num
        )
      },
      onConfirmJobCategory(e) {
        this.form.jobCategory = e
        this.showJobCategory = false
      },
      onConfirmSex(e) {
        this.form.gender = e
        this.showSex = false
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
  }

  ::v-deep .van-field__right-icon .van-icon {
    color: #7ba2fa !important;
  }
</style>
