<template>
  <div class="addApply">
    <van-sticky>
      <van-notice-bar left-icon="volume-o" text="请按照提示信息认真填写" />
    </van-sticky>
    <div class="form">
      <van-form validate-first ref="form">
        <!-- 本人信息填写 -->
        <van-field readonly required name="pickerDevice" v-model="form.name" label="姓名" placeholder="请输入姓名" />
        <van-field readonly required name="pickerDevice" v-model="form.workNumber" label="工号" placeholder="请输入工号" />
        <van-field readonly required name="pickerDevice" v-model="form.dept" label="部门" placeholder="请输入部门" />
        <van-field required name="pickerDevice" v-model="form.position" label="岗位" :rules="[{required: true, trigger: 'onBlur'}]" placeholder="请输入岗位" />
        <van-field required name="gender" label="性别" :rules="[{required: true, trigger: 'onBlur'}]" v-model="form.gender">
          <van-field required name="picker" />
          <template #input>
            <van-radio-group v-model="form.gender" checked-color="#457CBC" :rules="[{required: true, trigger: 'onBlur'}]" direction="horizontal">
              <van-radio icon-size="14" name="1">男</van-radio>
              <van-radio icon-size="14" name="2">女</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field
          required
          clickable
          readonly
          name="picker"
          v-model="form.education"
          right-icon="arrow-down"
          :rules="[{required: true, trigger: 'onBlur'}]"
          label="学历"
          placeholder="请选择学历"
          @click="showEducation = true"
        />
        <van-field
          required
          clickable
          readonly
          name="picker"
          v-model="form.degree"
          right-icon="arrow-down"
          :rules="[{required: true, trigger: 'onBlur'}]"
          label="学位"
          placeholder="请选择学位"
          @click="showDegree = true"
        />
        <van-field
          required
          clickable
          readonly
          name="picker"
          v-model="form.birthday"
          label="出生日期"
          placeholder="请选择出生日期"
          right-icon="arrow-down"
          @click="showBirthday = true"
          :rules="[{required: true, trigger: 'onBlur'}]"
        />
        <van-field
          required
          clickable
          readonly
          name="picker"
          v-model="form.entryTime"
          label="入职日期"
          placeholder="请选择入职日期"
          right-icon="arrow-down"
          @click="showEntryTime = true"
          :rules="[{required: true, trigger: 'onBlur'}]"
        />
        <van-field required name="pickerDevice" v-model="form.birthPlace" :rules="[{required: true, trigger: 'onBlur'}]" label="户籍地址" placeholder="xx省xx市xx区（县）xx街道xx路xx弄xx号" />
        <van-field
          required
          clickable
          readonly
          name="picker"
          v-model="form.examCollege"
          label="参加高考时的生源地"
          placeholder="请选择生源地"
          right-icon="arrow-down"
          @click="showExamAddress = true"
          :rules="[{required: true, trigger: 'onBlur'}]"
        />
        <van-field name="pickerDevice" :rules="[{required: true, trigger: 'onBlur'}]" label="本人在沪名下是否有房产" required>
          <template #input>
            <van-radio-group checked-color="#457CBC" v-model="form.hoseInSh" direction="horizontal">
              <van-radio icon-size="14" name="1">是</van-radio>
              <van-radio icon-size="14" name="0">否</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field name="pickerDevice" :rules="[{required: true, trigger: 'onBlur'}]" label="本人是否享受公司内福利租房待遇" required>
          <template #input>
            <van-radio-group checked-color="#457CBC" v-model="form.isBenefit" direction="horizontal">
              <van-radio icon-size="14" name="1">是</van-radio>
              <van-radio icon-size="14" name="0">否</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field name="pickerDevice" :rules="[{required: true, trigger: 'onBlur'}]" label="婚姻状况" required>
          <van-field required name="picker" />
          <template #input>
            <van-radio-group checked-color="#457CBC" v-model="form.isMarriage" direction="horizontal">
              <van-radio icon-size="14" name="0">未婚</van-radio>
              <van-radio icon-size="14" name="1">已婚</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <!-- 配偶信息填写（仅在婚姻状态为已婚时显示） -->
        <van-field required v-show="spouseInfoShow" name="pickerDevice" v-model="form.spouseName" :rules="spouseRules" label="配偶姓名" placeholder="请输入配偶姓名" />
        <van-field
          required
          v-show="spouseInfoShow"
          clickable
          readonly
          name="picker"
          v-model="form.spouseBirth"
          :rules="spouseRules"
          label="配偶出生日期"
          placeholder="请选择配偶出生日期"
          right-icon="arrow-down"
          @click="showSpouseBirthday = true"
        />
        <van-field required v-show="spouseInfoShow" name="pickerDevice" v-model="form.spouseBirthPlace" :rules="spouseRules" label="配偶户籍地址" placeholder="xx省xx市xx区（县）xx街道xx路xx弄xx号" />
        <van-field required v-show="spouseInfoShow" name="pickerDevice" v-model="form.spouseCompany" :rules="spouseRules" label="配偶工作单位、部门、岗位" placeholder="xx公司xx部门xx岗位" />
        <van-field required v-show="spouseInfoShow" name="spouseEstate" :rules="spouseRules" label="配偶在沪名下是否有房产">
          <template #input>
            <van-radio-group checked-color="#457CBC" v-model="form.spouseHouseInSh" :rules="spouseRules" direction="horizontal">
              <van-radio icon-size="14" name="1">是</van-radio>
              <van-radio icon-size="14" name="0">否</van-radio>
            </van-radio-group>
          </template>
        </van-field>
      </van-form>
      <div class="line" />
      <div class="resultCard">
        <h3>补贴预估</h3>
        <div>
          <p :class="getClass(result)">{{ resultInfo }}</p>
          <!-- <van-button plain color="#457CBC" type="info" @click="getResult">
            预估
          </van-button> -->
        </div>
      </div>
      <div class="promiseInfo">
        <van-checkbox v-model="form.promise" checked-color="orangered" style="margin: 10px">我承诺:</van-checkbox>
        <p>本人所填上述信息均真实有效，一旦上述所填个人相关信息（指本人及配偶的户籍、房产信息）发生变更，本人将第一时间将有关变更信息上报人力资源部。</p>
        <p>如所填信息不真实或未及时将变更信息上报，本人自愿接受公司的纪律处分并将所得青年人才租房补助全数返还。</p>
        <!-- <van-button round size="normal" color="orangered" plain @click="showSignCanvas = true">请署名</van-button> -->
      </div>
      <div>
        <van-button class="button" block color="#457CBC" native-type="button" :loading="btnLoading" :disabled="!result" loading-text="加载中..." @click="submit">提交</van-button>
      </div>
    </div>
    <!-- 弹出选择 -->
    <van-popup v-model="showBirthday" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="选择出生日期"
        :formatter="formatter"
        @confirm="onConfirmBirthday"
        @cancel="showBirthday = false"
      />
    </van-popup>
    <van-popup v-model="showEntryTime" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="选择入职日期"
        :formatter="formatter"
        @confirm="onConfirmEntryTime"
        @cancel="showEntryTime = false"
      />
    </van-popup>
    <van-popup v-model="showSpouseBirthday" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="选择配偶出生日期"
        :formatter="formatter"
        @confirm="onConfirmSpouseBirthday"
        @cancel="showSpouseBirthday = false"
      />
    </van-popup>
    <van-popup v-model="showExamAddress" position="bottom">
      <van-area title="请选择生源地" :area-list="areaList" :columns-num="2" @confirm="onConfirmStudentAddress" @cancel="showExamAddress = false" />
    </van-popup>
    <van-popup v-model="showDegree" position="bottom">
      <van-picker title="请选择学位" show-toolbar :columns="columnsDegree" :columns-num="2" @confirm="onConfirmDegree" @cancel="showDegree = false" />
    </van-popup>
    <van-popup v-model="showEducation" position="bottom">
      <van-picker title="请选择学历" show-toolbar :columns="columnsEducation" :columns-num="2" @confirm="onConfirmEducation" @cancel="showDegree = false" />
    </van-popup>
    <!-- 遮罩层显示签名板 -->
    <van-overlay :show="showSignCanvas" @click="showSignCanvas = false">
      <div class="wrapper" @click.stop>
        <div class="sign">
          <sign-canvas class="sign-canvas" ref="SignCanvas" :options="options" v-model="signValue" />
          <div class="btnList" ref="btnList">
            <van-button color="red" size="large" @click="clearSignImg">清空</van-button>
            <van-button type="primary" size="large" @click="saveSignImg">保存</van-button>
            <van-button type="info" plain size="large" @click="back">返回</van-button>
          </div>
        </div>
      </div>
    </van-overlay>
  </div>
</template>

<script>
  import {Toast} from 'vant'
  import {areaList} from '@vant/area-data'
  import DateFormat from '../../../utils/dateformat'
  import network from '../../../utils/network'
  import routeTo from '../../../utils/routeTo'
  import SignCanvas from 'sign-canvas'

  export default {
    name: 'Create',
    components: {
      SignCanvas
    },

    data() {
      return {
        resultInfo: '',
        result: false,
        btnLoading: false,
        spouseInfoShow: false,
        areaList,
        SignCanvas,
        showSignCanvas: false,
        signValue: null,
        birthdayValue: '',
        //学厉选项
        columnsEducation: ['高中及以下', '大学专科', '大学本科', '硕士研究生', '博士研究生'],
        //学位选项
        columnsDegree: ['无', '学士学位', '硕士学位', '博士学位'],
        //配置签名板
        options: {
          lastWriteSpeed: 1, //书写速度 [Number] 可选
          lastWriteWidth: 2, //下笔的宽度 [Number] 可选
          lineCap: 'round', //线条的边缘类型 [butt]平直的边缘 [round]圆形线帽 [square]	正方形线帽
          lineJoin: 'round', //线条交汇时边角的类型  [bevel]创建斜角 [round]创建圆角 [miter]创建尖角。
          // canvasWidth: "750", //canvas宽高 [Number] 可选
          // canvasHeight: "500", //高度  [Number] 可选
          isShowBorder: false, //是否显示边框 [可选]
          bgColor: '#fcc', //背景色 [String] 可选
          borderWidth: 1, // 网格线宽度  [Number] 可选
          borderColor: '#ff787f', //网格颜色  [String] 可选
          writeWidth: 5, //基础轨迹宽度  [Number] 可选
          maxWriteWidth: 30, // 写字模式最大线宽  [Number] 可选
          minWriteWidth: 5, // 写字模式最小线宽  [Number] 可选
          writeColor: '#101010', // 轨迹颜色  [String] 可选
          isSign: true, //签名模式 [Boolean] 默认为非签名模式,有线框, 当设置为true的时候没有任何线框
          imgType: 'png' //下载的图片格式  [String] 可选为 jpeg  canvas本是透明背景的
        },
        form: {
          name: '',
          dept: '',
          workNumber: '',
          position: '',
          entryTime: '',
          isBenefit: '0',
          gender: '1',
          education: '',
          degree: '',
          birthday: '',
          birthPlace: '',
          examCollege: '',
          hoseInSh: '0',
          isMarriage: '0',
          spouseName: '',
          spouseBirth: '',
          spouseBirthPlace: '',
          spouseCompany: '',
          spouseHouseInSh: '0',
          promise: false,
          approveStatus: 0,
          sign: null,
          org: ''
        },
        bizObj: {
          creatorCode: '',
          stringMap: []
        },
        minDate: new Date(1900, 0, 1),
        maxDate: new Date(),
        currentDate: new Date(),
        showBirthday: false,
        showEntryTime: false,
        showSpouseBirthday: false,
        showExamAddress: false,
        showDegree: false,
        showEducation: false,
        orgInfo: '',
        spouseRules: [
          {
            required: false,
            trigger: 'onBlur'
          }
        ],
        userId: ''
      }
    },
    created() {
      const a = JSON.parse(sessionStorage.getItem('lxInfo'))
      this.userId = JSON.parse(sessionStorage.getItem('userDetail')).userId
      this.orgInfo = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments
      this.form.org = ''
      const bb = []
      JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments.forEach((item) => {
        bb.push(item.name)
      })
      this.form.org = bb.reverse().join('-')
      const obj = {
        name: a.name,
        dept: `${this.orgInfo[1].name}`,
        workNumber: a.employeeNumber,
        phone: a.mobilePhone.number
      }
      console.log('部门信息：', obj.dept)
      this.form = {...this.form, ...obj}
    },
    mounted() {},
    watch: {
      //验证已婚状态，如已婚则需填写配偶信息
      'form.isMarriage'(val) {
        console.log(val)
        if (val === '1') {
          this.spouseInfoShow = true
          this.spouseRules = [
            {
              required: true,
              trigger: 'onBlur'
            }
          ]
        } else {
          this.spouseInfoShow = false
          this.spouseRules = [
            {
              required: false,
              trigger: 'onBlur'
            }
          ]
          this.form.spouseName = ''
          this.form.spouseBirth = ''
          this.form.spouseBirthPlace = ''
          this.form.spouseCompany = ''
          this.form.spouseHouseInSh = '0'
        }
      },
      //填写的表单数据有变化时，判断是否符合申请条件
      form: {
        deep: true,
        handler() {
          this.getResult()
        }
      }
    },
    methods: {
      //选择出生日期
      onConfirmBirthday(value) {
        if (!value) return
        this.form.birthday = DateFormat('YYYY-mm-dd', value)
        this.userBirthdayValue = value
        this.showBirthday = false
      },
      onConfirmEntryTime(value) {
        if (!value) return
        this.form.entryTime = DateFormat('YYYY-mm-dd', value)
        this.userEntryTimeValue = value
        this.showEntryTime = false
      },
      //选择配偶出生日期
      onConfirmSpouseBirthday(value) {
        if (!value) return
        this.form.spouseBirth = DateFormat('YYYY-mm-dd', value)
        this.showSpouseBirthday = false
      },
      //选择高考时生源地
      onConfirmStudentAddress(value) {
        if (!value) return
        this.form.examCollege = value[0].name + ' ' + value[1].name
        this.showExamAddress = false
      },
      //选择学历
      onConfirmEducation(value) {
        if (!value) return
        this.form.education = value
        this.showEducation = false
        console.log('已选择学历：', this.form.education)
      },
      //选择学位
      onConfirmDegree(value) {
        if (!value) return
        this.form.degree = value
        this.showDegree = false
        console.log('已选择学位：', this.form.degree)
      },

      //预估结果
      getResult() {
        var currentYear = DateFormat('YYYY', new Date())
        var currentMonth = DateFormat('mm', new Date())
        let suserAge = false //申请人年龄小于等于35岁时为true
        let EntryYear = false //申请人入职3年以内时为true
        let userEdu = false //申请人学历为大学及以上时为true
        let userHouse = false //申请人名下无房产时为true
        let spouseHouse = false //申请人未婚或配偶名下无房产时为true
        let userExam = false //申请人参加高考时为非上海生源时为true

        //判断申请人年龄是否符合条件
        if (this.userBirthdayValue) {
          let age = parseInt(currentYear) - parseInt(DateFormat('YYYY', this.userBirthdayValue))

          if (age < 36) {
            suserAge = true
          } else if (age == 36 && parseInt(currentMonth) < parseInt(DateFormat('mm', this.userBirthdayValue))) {
            suserAge = true
          }
        }
        //判断申请人入职时间是否符合条件
        if (this.userEntryTimeValue) {
          let eYear = parseInt(currentYear) - parseInt(DateFormat('YYYY', this.userEntryTimeValue))

          if (eYear < 3) {
            EntryYear = true
            console.log('1')
          } else if (eYear == 3 && parseInt(currentMonth) < parseInt(DateFormat('mm', this.userEntryTimeValue))) {
            EntryYear = true
          }
        }

        //判断申请人学历是否符合条件
        if (this.form.education) {
          if (this.form.education === '大学本科' || this.form.education === '硕士研究生' || this.form.education === '博士研究生') {
            userEdu = true
          }
        }

        //判断申请人在沪名下是否有房产
        if (this.form.hoseInSh) {
          if (this.form.hoseInSh == '0') {
            userHouse = true
          }
        }
        //判断申请人配偶在沪名下是否有房产
        if (this.form.spouseHouseInSh) {
          if (this.form.spouseHouseInSh == '0' || this.form.isMarriage == '0') {
            spouseHouse = true
          }
        }
        //判断申请人是否为上海市生源
        if (this.form.examCollege) {
          if (this.form.examCollege.search('上海') == -1) {
            userExam = true
          }
        }

        //条件判断
        if (suserAge && EntryYear && userEdu && userHouse && spouseHouse && userExam) {
          /*
        1)35周岁（含）以下
        2)大学本科（含）以上学历
        3)参加高考时为非上海生源;
        4)本人名下或夫妻双方名下在沪无房产
         */
          this.resultInfo = '符合标准，补贴标准：1500元/月'
          if (this.form.isBenefit == '1') {
            this.resultInfo = '符合标准，由于您已享受公司内福利租房待遇且由公司承担租房成本，若成本高于本制度规定的补贴标准的则不再另发补贴，若成本低于本制度规定的补贴标准的则补足差额部分。'
          }
          this.result = true
        } else {
          this.resultInfo = '抱歉，您不符合申请条件，请确认申请条件并检查填写信息后重新评估，或联系咨询人力资源部！'
          this.result = false
        }
        console.log(
          '年龄是否符合：',
          suserAge,
          '入职年限是否符合：',
          EntryYear,
          '学历是否符合：',
          userEdu,
          '申请人生源地是否符合：',
          userExam,
          '名下是否有房：',
          userHouse,
          spouseHouse,
          '是否享受租房福利',
          this.form.isBenefit
        )
      },
      //清除画板
      clearSignImg() {
        this.$refs.SignCanvas.canvasClear()
      },
      //保存签名
      saveSignImg() {
        console.log(this.signValue, 'signValue')
        if (this.signValue == null) {
          this.$toast.fail('请先签名')
        } else {
          console.log('保存签名')
          this.$dialog
            .confirm({
              title: '签名确认',
              message: '请先确认签名是否正确'
            })
            .then(() => {
              this.form.sign = this.$refs.SignCanvas.saveAsImg()
              ;(this.showSignCanvas = false),
                Toast.success({
                  message: '保存成功'
                })
            })
            .catch(() => {
              console.log(2)
              this.$toast.fail({
                message: '签名取消,请重新签名',
                onClose: () => {
                  this.$refs.SignCanvas.canvasClear()
                }
              })
            })
        }
      },
      //取消
      back() {
        this.showSignCanvas = false
      },
      //提交表单
      submit() {
        ;(this.bizObj = {
          creatorCode: this.form.workNumber,
          dept: this.form.dept,
          userId: this.userId,
          stringMap: {
            name: this.form.name,
            workNumber: this.form.workNumber,
            dept: this.form.dept,
            position: this.form.position,
            gender: this.form.gender,
            entryTime: this.form.entryTime,
            education: this.form.education,
            degree: this.form.degree,
            birthday: this.form.birthday,
            birthPlace: this.form.birthPlace,
            examCollege: this.form.examCollege,
            isBenefit: this.form.isBenefit,
            hoseInSh: this.form.hoseInSh,
            isMarriage: this.form.isMarriage,
            spouseName: this.form.spouseName,
            spouseBirth: this.form.spouseBirth,
            spouseBirthPlace: this.form.spouseBirthPlace,
            spouseCompany: this.form.spouseCompany,
            spouseHouseInSh: this.form.spouseHouseInSh
          }
        }),
          (this.form.dept = this.orgInfo[1].name)
        this.btnLoading = true
        const load = Toast.loading({
          message: '加载中...',
          forbidClick: true,
          loadingType: 'spinner'
        })
        this.$refs.form
          .validate()
          .then(() => {
            //验证承诺信息
            // if (this.form.promise && this.signValue) {
            if (this.form.promise) {
              // console.log("提交表单数据：",this.form)
              console.log('提交数据对象：', this.bizObj)
              network.post('/sh/approve/app/insert', this.bizObj).then((res) => {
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
                  load.clear()
                  Toast.clear()
                }
              })
            } else {
              this.btnLoading = false
              Toast.fail({
                duration: 2000,
                forbidClick: true,
                message: '请阅读承诺提示'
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
      goBack() {
        if (this.$route.path === '/') {
        } else {
          this.$router.go(-1) //返回上一层
        }
      },
      getClass(result) {
        if (result) {
          return 'green'
        } else {
          return 'red'
        }
      }
    }
  }
</script>

<style lang="less" scoped>
  .addApply {
    margin: 0;
    padding: 0;
    top: 40px;
    height: 100vh;
    overflow: auto;
    display: flex;
    flex-direction: column;
    .form {
      margin: 8px;
      box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      border-radius: 5px;
    }

    .resultCard {
      background: white;
      box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      padding: 8px;
      display: flex;
      flex-direction: column;

      h3 {
        color: #457cbc;
        font-size: medium;
        margin-bottom: 8px;
      }

      div {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        p {
          margin-left: 8px;
          font-size: 14px;
        }

        button {
          text-align: center;
          margin-left: 8px;
          height: 32px;
          display: block;
          white-space: nowrap;
          // width: 80px;
        }
      }
    }
    .promiseInfo {
      background: white;
      box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);

      display: flex;
      flex-direction: column;
      margin: 8px 0px;

      p {
        font-size: 14px;
        margin: 8px 0;
        margin-left: 16px;
        margin-right: 8px;
        color: #e6a23c;
      }
    }

    .button {
      border-radius: 5px;
    }

    .line {
      border: 2px dotted #eee;
      margin-bottom: 5px;
    }

    .wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }

    .btnList {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      padding: 30px 0;
      display: flex;
      justify-content: center;
    }

    .sign-canvas {
      display: block;
      margin: 0 auto;
      background: #f1f1f1 !important;
      border-radius: 8px;
    }

    .red {
      color: #f56c6c;
    }
    .green {
      color: #67c23a;
    }
  }
</style>
