<template>
  <div>
    <van-form validate-first @failed="onFailed" class="form" ref="form" v-if="type === 'receive'">
      <van-field
          required
          readonly
          clickable
          name="pickerDevice"
          :value="form.equipmentTypeStr"
          label="设备类型"
          placeholder="请选择设备类型"
          right-icon="arrow-down"
          @click="showDevicePicker = true"
          :rules="[{ required: true,trigger:'onBlur/onChange' }]"
      />
      <van-field
          required
          readonly
          clickable
          name="picker"
          :value="form.faultTypeStr"
          label="故障类型"
          placeholder="请选择故障类型"
          right-icon="arrow-down"
          @click="showFaultPicker = true"
          :rules="[{ required: true,trigger:'onBlur/onChange'}]"
      />
      <van-field
          required
          clearable
          readonly
          clickable
          name="datetimePicker"
          :value="predictStartTime"
          label="预计开始时间"
          placeholder="选择时间"
          right-icon="clock-o"
          @click="showStartTimePicker = true"
          :rules="[{ required: true,trigger:'onBlur/onChange'}]"
      />
      <van-field
          required
          clearable
          readonly
          clickable
          name="datetimePicker"
          :value="predictEndTime"
          label="预计结束时间"
          placeholder="选择时间"
          right-icon="clock-o"
          @click="showEndTimePicker = true"
          :rules="[{ required: true,trigger:'onBlur/onChange'}]"
      />
      <van-field
          v-model="form.orderRemark"
          rows="4"
          autosize
          label="备注说明"
          type="textarea"
          placeholder="请输入备注"
      />
      <van-cell class="left_cell">
        <template #title>
          <span class="custom-title">图片上传</span>
        </template>
        <template #right-icon>
          <span>{{ num }}/9</span>
        </template>
      </van-cell>
      <van-field name="uploader" label=""
      >

        <template #input>
          <image-upload :file-list.sync="form.buFileInfoList" :num.sync="num"></image-upload>
        </template>
      </van-field>
      <div style="margin: 16px;">
        <van-button block type="info" native-type="button"
                    :loading="btnLoading"
                    loading-text="加载中..."
                    @click="submit">提交
        </van-button>
      </div>


    </van-form>

    <van-form validate-first @failed="onFailed" class="form" ref="form" v-if="type === 'complete'">
      <van-field
          required
          readonly
          clickable
          name="pickerDevice"
          :value="form.serviceTypeStr"
          label="服务类型"
          placeholder="请选择服务类型"
          right-icon="arrow-down"
          @click="showServiceTypePicker = true"
          :rules="[{ required: true,trigger:'onBlur/onChange' }]"
      />

      <van-field
          v-model="form.comment"
          rows="4"
          autosize
          label="备注说明"
          type="textarea"
          placeholder="请输入备注"
      />
      <van-cell class="left_cell">
        <template #title>
          <span class="custom-title">图片上传</span>
        </template>
        <template #right-icon>
          <span>{{ num }}/9</span>
        </template>
      </van-cell>
      <van-field name="uploader" label=""
      >

        <template #input>
          <image-upload :file-list.sync="form.buFileInfoList" :num.sync="num"></image-upload>
        </template>
      </van-field>
      <div style="margin: 16px;">
        <van-button block type="info" native-type="button"
                    :loading="btnLoading"
                    loading-text="加载中..."
                    @click="submit">提交
        </van-button>
      </div>
    </van-form>

    <van-form validate-first @failed="onFailed" class="form" ref="form" v-if="type === 'appraise'">

      <van-field
          v-model="appraiseForm.commentContent"
          rows="4"
          autosize
          label="备注说明"
          type="textarea"
          placeholder="请输入备注"
      />
      <van-field name="technicalSkills" label="技术能力">
        <template #input>
          <van-rate v-model="appraiseForm.technicalSkills" color="#ffd21e"></van-rate>
        </template>
      </van-field>
      <van-field name="rate" label="服务态度">
        <template #input>
          <van-rate v-model="appraiseForm.serviceAttitude" color="#ffd21e"></van-rate>
        </template>
      </van-field>
      <van-field name="rate" label="响应速度">
        <template #input>
          <van-rate v-model="appraiseForm.respondingSpeed" color="#ffd21e"></van-rate>
        </template>
      </van-field>
      <van-cell class="left_cell">
        <template #title>
          <span class="custom-title">图片上传</span>
        </template>
        <template #right-icon>
          <span>{{ num }}/9</span>
        </template>
      </van-cell>
      <van-field name="uploader" label=""
      >
        <template #input>
          <image-upload :file-list.sync="appraiseForm.buFileInfoList" :num.sync="num"></image-upload>
        </template>
      </van-field>
      <div style="margin: 16px;">
        <van-button block type="info" native-type="button"
                    :loading="btnLoading"
                    loading-text="加载中..."
                    @click="submit">提交
        </van-button>
      </div>
    </van-form>


    <van-popup v-model="showDevicePicker" position="bottom">
      <van-picker
          show-toolbar
          :columns="deviceColumns"
          @confirm="onConfirmDevice"
          @cancel="showDevicePicker = false"
      >
        <template #option="option">
          <div>{{ option.name }}</div>
        </template>
      </van-picker>
    </van-popup>
    <van-popup v-model="showFaultPicker" position="bottom">
      <van-picker
          show-toolbar
          :columns="faultColumns"
          @confirm="onConfirmFault"
          @cancel="showFaultPicker = false"
      >
        <template #option="option">
          <div>{{ option.name }}</div>
        </template>
      </van-picker>
    </van-popup>
    <van-popup v-model="showStartTimePicker" position="bottom">
      <van-datetime-picker
          type="datetime"
          title="选择年月日"
          v-model="currentDate"
          :min-date="minDate"
          :max-date="maxDate"
          :formatter="formatter"
          @confirm="onConfirmStartDate"
          @cancel="showStartTimePicker = false"
      />
    </van-popup>

    <van-popup v-model="showEndTimePicker" position="bottom">
      <van-datetime-picker
          type="datetime"
          title="选择年月日"
          v-model="currentEndDate"
          :min-date="minDate"
          :max-date="maxDate"
          :formatter="formatter"
          @confirm="onConfirmEndDate"
          @cancel="showEndTimePicker = false"
      />
    </van-popup>

    <van-popup v-model="showServiceTypePicker" position="bottom">
      <van-picker
          show-toolbar
          :columns="serviceTypeList"
          @confirm="onConfirmServiceType"
          @cancel="showServiceTypePicker = false"
      >
        <template #option="option">
          <div>{{ option.name }}</div>
        </template>
      </van-picker>
    </van-popup>
  </div>

</template>

<script>
import {Toast} from "vant";
import ImageUpload from "@/components/commom/ImageUpload";
import moment from 'moment'
import {complete, receive, relationTree, queryAll, appraise, detail} from '@/api/Problem'
import {getCurrUser, getCurrDateNextYear, getCurrDatePrevTenYear, genUuid} from "@/utils";

export default {
  name: "Handle",
  components: {ImageUpload},
  data() {
    return {
      type: null,
      btnLoading: false,
      showDevicePicker: false,
      showFaultPicker: false,
      showServiceTypePicker: false,
      showStartTimePicker: false,
      showEndTimePicker: false,
      deviceColumns: [],
      faultColumns: [],
      serviceTypeList: [],
      minDate: getCurrDatePrevTenYear(),
      maxDate: getCurrDateNextYear(),
      currentDate: new Date(),
      currentEndDate: new Date(),
      num: 0,
      predictStartTime: null,
      predictEndTime: null,
      form: {
        id: null,
        predictStartTime: null,
        predictEndTime: null,
        equipmentType: null,
        equipmentTypeStr: null,
        faultType: null,
        faultTypeStr: null,
        serviceType:null,
        orderRemark: null,
        comment: null,
        buFileInfoList: [],
      },
      appraiseForm:{
        id: null,
        commentContent: '已完美解决问题，感谢！',
        buFileInfoList: [],
        technicalSkills: 5,
        serviceAttitude: 5,
        respondingSpeed: 5,
      }
    }
  },
  created() {

    this.type = this.$route.query.type
    this.form.id = this.$route.query.busId
    this.appraiseForm.id = this.$route.query.busId
    this.getData()
    relationTree().then(res => {
      this.deviceColumns = res
    })
    if (this.type === 'receive') {
      let date= new Date()
      let currentEndDate=moment().add(1,'hours').toDate()
      this.currentEndDate = currentEndDate
      console.log(currentEndDate)
      this.predictStartTime = this.formatDate( this.currentDate);
      this.form.predictStartTime = this.timeFormat(this.currentDate, true);

      this.predictEndTime = this.formatDate(currentEndDate);
      this.form.predictEndTime = this.timeFormat(currentEndDate);
      this.form.orderRemark = '我会尽快处理，请您耐心等候。'
    } else if (this.type === 'complete') {
      queryAll({type: 3}).then(res => {
        this.serviceTypeList = res
      })
      this.form.comment = '很荣幸为您服务，祝您工作顺利！请为本次服务评价。'
    }
  },
  methods: {
    getData() {
      Promise.all([detail(this.form.id, {}), relationTree()])
          .then(res => {
            let item = res[0]
            this.form.equipmentType = item.equipmentType
            this.form.equipmentTypeStr = item.equipmentType
            this.form.faultType = item.faultType
            this.form.faultTypeStr = item.faultType

            let tree=res[1]
            if(tree && tree.length>0){
              for (let i = 0; i < tree.length; i++) {
                if(tree[i].name ===  item.equipmentType){
                  this.faultColumns = tree[i].bindList ? tree[i].bindList : []
                }
              }
            }
          }).catch(reason => {
        console.log(reason)
      })
    },
    goPage() {
      this.$router.push('/problem/solution')
    },
    onConfirmDevice(value) {
      if (!value) return
      let find = value.bindList
      this.faultColumns = find ? find : []
      this.form.equipmentTypeStr = value.name;
      this.form.equipmentType = value.name;

      this.form.faultTypeStr = null;
      this.form.faultType = null;
      this.showDevicePicker = false;
    },
    onConfirmFault(value) {
      if (!value) {
        return
      }
      this.form.faultTypeStr = value.name;
      this.form.faultType = value.name;
      this.showFaultPicker = false;
    },
    onConfirmServiceType(value) {
      if (!value) {
        return
      }
      this.form.serviceTypeStr = value.name;
      this.form.serviceType = value.name;
      this.showServiceTypePicker = false;
    },
    onFailed(errorInfo) {
      console.log('failed', errorInfo);
    },
    submit() {
      if (this.form.predictStartTime && this.form.predictEndTime) {
        let isBefore = moment(this.form.predictStartTime).isBefore(moment(this.form.predictEndTime))

        if (!isBefore) {
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: '预计结束时间不能早于开始时间'
          });
          return;
        }
      }
      this.btnLoading = true
      const load = Toast.loading({
        message: '加载中...',
        forbidClick: true,
        loadingType: 'spinner',
      });
      this.$refs.form.validate().then(() => {
        this.submitData()
      }).catch(reason => {
        this.btnLoading = false
        console.log(reason)
        load.clear()
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: '请填写必填项'
        });
      })

    },
    submitData() {
      const load = Toast.loading({
        message: '加载中...',
        forbidClick: true,
        loadingType: 'spinner',
      });
      let data = JSON.parse(JSON.stringify(this.form))
      delete data.equipmentTypeStr
      delete <data className="faultTypeStr"></data>

      const {taskId} = this.$route.query
      data.processTask = {
        id: taskId,
      }
      if (this.type === 'receive') {
        receive(getCurrUser(), data).then(value => {
          this.$router.push({
            path: '/problem/detail/' + this.$route.query.busId,
            query: {
              taskId: this.$route.query.taskId,
              _t: (+new Date())
            }
          })
          Toast.success({
            duration: 1000,
            forbidClick: true,
            message: '保存成功'
          });
        }).catch(reason => {
          this.btnLoading = false
          console.log(reason)
          load.clear()
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: reason.message
          });
        })
      } else if (this.type === 'complete') {
        complete(getCurrUser(), {
          taskId: taskId,
          comment: this.form.comment,
          buFileInfoList: this.form.buFileInfoList,
          busId: this.form.id,
          serviceType:this.form.serviceType
        }).then(value => {
          this.$router.replace({
            path: '/home',
            query: {_t: (+new Date())}
          })
          Toast.success({
            duration: 1000,
            forbidClick: true,
            message: '保存成功'
          });
        }).catch(reason => {
          this.btnLoading = false
          console.log(reason)
          load.clear()
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: reason.message
          });
        })
      } else if (this.type === 'appraise') {
        appraise(getCurrUser(), this.appraiseForm).then(value => {
          this.$router.replace({
            path: '/home',
            query: {_t: (+new Date())}
          })
          Toast.success({
            duration: 1000,
            forbidClick: true,
            message: '保存成功'
          });
        })
      }
    },
    onConfirmStartDate(value) {
      this.predictStartTime = this.formatDate(value);
      this.form.predictStartTime = this.timeFormat(value, true);
      this.showStartTimePicker = false;
    },
    onConfirmEndDate(value) {
      this.predictEndTime = this.formatDate(value);
      this.form.predictEndTime = this.timeFormat(value);
      this.showEndTimePicker = false;
    },
    formatter(type, val) {
      if (type === 'year') {
        return `${val}年`;
      } else if (type === 'month') {
        return `${val}月`;
      } else if (type === 'day') {
        return `${val}日`;
      } else if (type === 'hour') {
        return val + '时';
      } else if (type === 'minute') {
        return val + '分';
      }
      return val;
    },
    formatDate(time) {
      return moment(time).format('YYYY-MM-DD HH:mm')

    },
    timeFormat(time, isStart) { // 时间格式化 2019-09-08
      return moment(time).format('YYYY-MM-DD HH:mm:ss')

    }
  }
}
</script>

<style scoped lang="less">
.form {
  ::v-deep .van-field__body textarea, ::v-deep .van-field__body input {
    color: rgba(0, 0, 0, 0.5);
  }
}
</style>
