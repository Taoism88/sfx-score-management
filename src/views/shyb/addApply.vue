<template>
  <div class="addApply">
    <div class="content">
      <div>
        <van-sticky>
          <van-notice-bar left-icon="volume-o" text="请按照提示信息认真填写" />
        </van-sticky>
        <van-form validate-first ref="form">
          <van-field readonly required name="pickerDevice" v-model="form.name" label="姓名" placeholder="请输入姓名" />
          <van-field readonly required name="pickerDevice" v-model="form.dept" label="部门" />
          <van-field readonly required name="pickerDevice" v-model="form.workNumber" label="工号" placeholder="请输入工号" />
          <van-field required name="pickerDevice" v-model="form.phone" label="联系电话" placeholder="请输入手机号" />
          <van-field required name="pickerDevice" v-model="form.politicStatus" placeholder="请输入政治面貌" label="政治面貌" :rules="[{required: true, trigger: 'onBlur'}]" />
          <van-field required name="pickerDevice" v-model="form.workCity" label="工作所在城市" placeholder="请输入工作所在城市" :rules="[{required: true, trigger: 'onBlur'}]" />
          <van-field
            required
            readonly
            clickable
            name="picker"
            v-model="form.reason"
            label="离沪事由"
            placeholder="请选择选择离开工作所在地事由"
            right-icon="arrow-down"
            @click="showFaultPicker = true"
            :rules="[{required: true, trigger: 'onChange'}]"
          />
          <van-field
            v-show="reasonDetailShow"
            required
            name="picker"
            v-model="form.reasonDetail"
            :label="reasonLabel"
            :placeholder="reasonplaceholder"
            :rules="[{required: true, trigger: 'onBlur'}]"
          />
          <van-field
            required
            clickable
            readonly
            name="picker"
            v-model="form.planLeaveTime"
            label="计划离开时间"
            placeholder="请选择计划离沪时间"
            right-icon="arrow-down"
            @click="showPlanLeaveTime = true"
            :rules="[{required: true, trigger: 'onBlur'}]"
          />
          <van-field name="ticketStatus" label="出行方式" required v-model="form.leaveTrafficStatus">
            <template #input>
              <van-checkbox-group v-model="form.leaveTrafficStatusArray" direction="horizontal">
                <van-checkbox icon-size="14" style="padding-bottom: 8px" :name="item.name" v-for="(item, index) in leaveTrafficStatusArray" :key="index" shape="square">
                  {{ item.name }}
                </van-checkbox>
              </van-checkbox-group>
            </template>
          </van-field>
          <van-field required name="picker" v-model="form.leaveTrafficInfo" label="出行交通信息" placeholder="车牌、车次、航班等信息" :rules="[{required: true, trigger: 'onBlur'}]" />
          <van-field required name="picker" v-model="form.arrivePlace" label="到达地点" placeholder="xx省xx市xx区（县）xx街道xx路xx弄xx号" :rules="[{required: true, trigger: 'onBlur'}]" />
          <van-field name="picker" v-model="form.viaPlace" label="途径地点" placeholder="中途过夜或停留2小时以上(xx省xx市xx区)" />
          <van-field
            name="picker"
            required
            clickable
            readonly
            v-model="form.planReturnTime"
            label="计划返回时间"
            right-icon="arrow-down"
            placeholder="请输入途径地点（中途过夜或停留2小时以上）"
            @click="showPlanReturnTime = true"
            :rules="[{required: true, trigger: 'onChange'}]"
          />
          <van-field name="ticketStatus" label="返回方式" required v-model="form.returnTrafficStatus">
            <template #input>
              <van-checkbox-group v-model="form.returnTrafficStatusArray" direction="horizontal">
                <van-checkbox icon-size="14" style="padding-bottom: 8px" :name="item.name" v-for="(item, index) in returnTrafficStatusArray" :key="index" shape="square">
                  {{ item.name }}
                </van-checkbox>
              </van-checkbox-group>
            </template>
          </van-field>
          <van-field required name="picker" v-model="form.returnTrafficInfo" label="返回交通信息" placeholder="车牌、车次、航班等信息" :rules="[{required: true, trigger: 'onBlur'}]" />
          <van-cell class="left_cell">
            <template #title>
              <span class="custom-title">图片上传</span>
            </template>
            <template #right-icon>
              <span>{{ num }}/9</span>
            </template>
          </van-cell>

          <van-field name="uploader" label="">
            <template #input>
              <image-upload :file-list.sync="form.buFileInfoList" :num.sync="num" :upload.sync="uploadSuccess"> </image-upload>
            </template>
          </van-field>
        </van-form>
      </div>
      <div class="line" />
      <div class="promiseInfo">
        <van-checkbox v-model="form.promise" checked-color="#ee0a24" style="margin: 10px">我承诺</van-checkbox>
        <p>本人承诺填报信息真实，本人所前往及途径区域，非国（境）外以及国内中高风险地区，目的地的疫情防控政策本人已提前了解。</p>
        <p>到达后本人将严格按照目的地疫情管理要求，按需核酸检测，履行向相关街道社区报备义务，做好居家健康监测。</p>
        <p>
          在目的地停留期间， 本人将减少外出活动，避免到人员密集的公共场所，做好个人疫情防护、安全防护和手部卫生清洁工作，保持良好的卫生和健康习惯,不参与各类聚集性活动，不参与私人聚会聚餐做好个人防护。
        </p>
      </div>
      <div class="line" />
      <div class="promiseInfo">
        <van-tag type="danger" size="large" style="font-size: 16px">注：</van-tag>
        <p>1.本表适用于《上航公司疫情防控标准化响应程序》二级以上响应期间离开工作地的情形</p>
        <p>2.审批角色据实审签，若没有填写“无”，原件交总体防控组（后勤保障共享中心）备案，复印件各部门留存。</p>
        <p>3.如所填信息发生变更，请及时报送所在部门及支部，并向总体防控组报告。</p>
        <p>4.所属单位参照执行。</p>
      </div>
      <div class="line" />
    </div>
    <div class="opt">
      <van-button block type="info" native-type="button" :loading="btnLoading" loading-text="加载中..." @click="submit">提交 </van-button>
    </div>
    <van-popup v-model="showFaultPicker" position="bottom">
      <van-picker show-toolbar :columns="leaveReasonColumns" @confirm="onConfirmFault" @cancel="showFaultPicker = false"> </van-picker>
    </van-popup>
    <van-popup v-model="showPlanLeaveTime" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="选择计划离开时间"
        :formatter="formatter"
        @confirm="onConfirmLeaveTime"
        @cancel="showPlanLeaveTime = false"
      />
    </van-popup>
    <van-popup v-model="showPlanReturnTime" position="bottom">
      <van-datetime-picker
        type="date"
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        title="计划返回时间"
        :formatter="formatter"
        @confirm="onConfirmReturnTime"
        @cancel="showPlanReturnTime = false"
      />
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
        showDevicePicker: false,
        showFaultPicker: false,
        deviceColumns: [],
        form: {
          name: '',
          dept: '',
          workNumber: '',
          phone: '',
          politicStatus: '', //政治面貌
          workCity: '', //工作所在城市
          reason: '', //事由
          reasonDetail: '', //事由明细
          planLeaveTime: '', //计划离开时间
          leaveTrafficInfo: '', //出行方式信息
          leaveTrafficStatus: '',
          arrivePlace: '', //到达地点
          viaPlace: '', //途径地点
          planReturnTime: '', //计划返回时间
          returnTrafficInfo: '', //返回方式信息
          returnTrafficStatus: '',
          promise: false,
          approveStatus: 0,
          org: '',
          buFileInfoList: []
        },
        leaveReasonColumns: [
          {
            text: '与配偶长期分居',
            value: 1
          },
          {
            text: '探望父母（子女）',
            value: 2
          },
          {
            text: '必要医疗就诊',
            value: 3
          },
          {
            text: '因公出差',
            value: 4
          },
          {
            text: '其他',
            value: 5
          }
        ],
        reasonLabel: '',
        reasonplaceholder: '',
        reasonDetailShow: false,
        minDate: new Date(2020, 0, 1),
        maxDate: new Date(2030, 12, 30),
        currentDate: new Date(),
        showPlanLeaveTime: false,
        showPlanReturnTime: false,
        selectPersonPerson: [
          {
            title: '所在支部书记',
            selectedPerson: ''
          },
          {
            title: '所在总支书记',
            selectedPerson: ''
          },
          {
            title: '业务分管领导',
            selectedPerson: ''
          },
          {
            title: '疫情分管领导',
            selectedPerson: ''
          }
        ],
        leaveTrafficStatusArray: [
          {
            id: 1,
            name: '自驾'
          },
          {
            id: 2,
            name: '火车（高铁）'
          },
          {
            id: 3,
            name: '飞机'
          },
          {
            id: 4,
            name: '长途大巴'
          },
          {
            id: 5,
            name: '轮船'
          },
          {
            id: 6,
            name: '其他'
          }
        ],
        returnTrafficStatusArray: [
          {
            id: 1,
            name: '自驾'
          },
          {
            id: 2,
            name: '火车（高铁）'
          },
          {
            id: 3,
            name: '飞机'
          },
          {
            id: 4,
            name: '长途大巴'
          },
          {
            id: 5,
            name: '轮船'
          },
          {
            id: 6,
            name: '其他'
          }
        ],
        orgInfo: '',
        num: 0,
        uploadSuccess: true
      }
    },
    created() {
      const a = JSON.parse(sessionStorage.getItem('lxInfo'))
      this.orgInfo = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments
      this.form.org = ''
      const bb = []
      JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments.forEach((item) => {
        bb.push(item.name)
      })
      this.form.org = bb.reverse().join('-')
      const obj = {
        name: a.name,
        dept: `${this.orgInfo[1].name}-${this.orgInfo[0].name}`,
        workNumber: a.employeeNumber,
        phone: a.mobilePhone.number
      }
      this.form = {...this.form, ...obj}
    },
    watch: {
      'form.reason'(val) {
        if (val) {
          this.reasonDetailShow = true
        }
      }
    },
    methods: {
      onConfirmFault(ele) {
        if (!ele) {
          return
        }
        this.form.reason = ele.text
        this.showFaultPicker = false
        this.reasonLabel = `事由补充`
        this.reasonplaceholder = `请输入事由补充，例配偶、父母居住地等`
      },
      onConfirmLeaveTime(value) {
        if (!value) return
        this.form.planLeaveTime = DateFormat('YYYY-mm-dd', value)
        this.showPlanLeaveTime = false
      },
      onConfirmReturnTime(value) {
        if (!value) return
        this.form.planReturnTime = DateFormat('YYYY-mm-dd', value)
        this.showPlanReturnTime = false
      },
      submit() {
        this.form.leaveTrafficStatus = this.form.leaveTrafficStatus || this.arrayJoin(this.form.leaveTrafficStatusArray)
        this.form.returnTrafficStatus = this.form.returnTrafficStatus || this.arrayJoin(this.form.returnTrafficStatusArray)
        this.form.dept = this.orgInfo[1].name
        if (this.form.leaveTrafficStatus && this.form.returnTrafficStatus) {
          this.btnLoading = true
          const load = Toast.loading({
            message: '加载中...',
            forbidClick: true,
            loadingType: 'spinner'
          })
          delete this.form.leaveTrafficStatusArray
          delete this.form.returnTrafficStatusArray
          this.$refs.form
            .validate()
            .then(() => {
              if (this.form.promise) {
                network.post('/depart/approve/app/insert', this.form).then((res) => {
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
                // .catch(() => {
                // 	load.clear()
                // 	this.btnLoading = false
                // 	Toast.fail({
                // 		duration: 1000,
                // 		forbidClick: true,
                // 		message: "系统故障，请联系信息化中心"
                // 	})
                // })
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
        } else if (this.form.leaveTrafficStatus && !this.form.returnTrafficStatus) {
          Toast.fail('请选择返回方式后再试！')
        } else if (!this.form.leaveTrafficStatus && this.form.returnTrafficStatus) {
          Toast.fail('请选择出行方式后再试！')
        } else {
          Toast.fail('请选择出行方式或返回方式后再试！')
        }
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
      toTips() {
        routeTo({
          level: 'secondRoute',
          info: {
            pageName: 'leaveTips'
          }
        })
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
</style>
