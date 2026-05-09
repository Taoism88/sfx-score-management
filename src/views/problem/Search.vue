<template>
  <div class="my_search">
    <div>
      <van-field
        readonly
        clickable
        name="pickerDevice"
        :value="form.equipmentType"
        label="设备类型"
        placeholder="请选择设备类型"
        right-icon="arrow-down"
        @click="showDevicePicker = true"
        :rules="[{ required: true, trigger: 'onBlur/onChange' }]"
      />
      <van-field
        readonly
        clickable
        name="picker"
        :value="form.faultType"
        label="故障类型"
        placeholder="请选择故障类型"
        right-icon="arrow-down"
        @click="showFaultPicker = true"
        :rules="[{ required: true, trigger: 'onBlur/onChange' }]"
      />
      <van-field
        v-model="form.dataNumber"
        label="数据编号"
        placeholder="请输入"
      />
      <van-field
        clearable
        readonly
        clickable
        name="datetimePicker"
        :value="startTimeStr"
        label="开始时间"
        placeholder="选择时间"
        right-icon="clock-o"
        @click="showStartTimePicker = true"
      />
      <van-field
        clearable
        readonly
        clickable
        name="datetimePicker"
        :value="endTimeStr"
        label="结束时间"
        placeholder="选择时间"
        right-icon="clock-o"
        @click="showEndTimePicker = true"
      />
      <van-field name="ticketStatus" label="单据状态">
        <template #input>
          <van-checkbox-group
            v-model="form.ticketStatus"
            direction="horizontal"
          >
            <van-checkbox
              icon-size="14"
              style="padding-bottom: 8px"
              :name="item.id"
              v-for="(item, index) in ticketStatus"
              :key="index"
              shape="square"
            >
              {{ item.name }}
            </van-checkbox>
          </van-checkbox-group>
        </template>
      </van-field>

      <van-field
        readonly
        @click="chooseLXUser"
        v-model="chooseUser"
        label="申报人"
        placeholder="申报人"
        right-icon="friends-o"
      />
      <div style="margin: 16px">
        <van-button block type="info" native-type="button" @click="submit"
          >搜索
        </van-button>
      </div>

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
          type="date"
          title="选择时间"
          v-model="startTime"
          :min-date="minDate"
          :max-date="maxDate"
          @confirm="onConfirmStartDate"
          @cancel="showStartTimePicker = false"
        />
      </van-popup>

      <van-popup v-model="showEndTimePicker" position="bottom">
        <van-datetime-picker
          type="date"
          title="选择时间"
          v-model="endTime"
          :min-date="minDate"
          :max-date="maxDate"
          @confirm="onConfirmEndDate"
          @cancel="showEndTimePicker = false"
        />
      </van-popup>
    </div>
  </div>
</template>

<script>
import { relationTree } from "@/api/Problem";
import projectConfig from "../../../project.config.js";

export default {
  name: "Search",
  data() {
    return {
      showStartTimePicker: false,
      showEndTimePicker: false,
      btnLoading: false,
      showDevicePicker: false,
      showFaultPicker: false,
      deviceColumns: [],
      faultColumns: [],

      minDate: new Date(new Date().getFullYear() - 2, 0, 1),
      maxDate: new Date(),
      startTime: new Date(),
      startTimeStr: "",
      endTime: new Date(),
      endTimeStr: "",
      form: {
        beginTime: null,
        endTime: null,
        equipmentType: null,
        faultType: null,
        dataNumber: null,
        jobNumber: null,
        declarer: null,
      },
      chooseUser: "",
      ticketStatus: [
        {
          id: 1,
          name: "待受理",
        },
        {
          id: 2,
          name: "已受理",
        },
        {
          id: 3,
          name: "待接单",
        },
        {
          id: 4,
          name: "已接单",
        },
        {
          id: 5,
          name: "待评价",
        },
        {
          id: 6,
          name: "已完结",
        },
      ],
    };
  },
  created() {
    relationTree().then((res) => {
      this.deviceColumns = res;
    });
  },
  mounted() {},
  methods: {
    formatter(type, val) {
      debugger;
      if (type === "year") {
        return `${val}年`;
      } else if (type === "month") {
        return `${val}月`;
      } else if (type === "day") {
        return `${val}日`;
      }
      return val;
    },
    onConfirmDevice(value) {
      if (!value) return;
      let find = value.bindList;
      this.faultColumns = find ? find : [];
      this.form.equipmentTypeStr = value.name;
      this.form.equipmentType = value.name;
      this.showDevicePicker = false;
    },
    onConfirmFault(value) {
      if (!value) {
        return;
      }
      this.form.faultTypeStr = value.name;
      this.form.faultType = value.name;
      this.showFaultPicker = false;
    },
    onConfirmStartDate(value) {
      this.form.beginTime = this.timeFormat(value) + " 00:00:00";
      this.startTimeStr = this.timeFormat(value);
      this.showStartTimePicker = false;
    },
    onConfirmEndDate(value) {
      this.form.endTime = this.timeFormat(value) + " 23:59:59";
      this.endTimeStr = this.timeFormat(value);
      this.showEndTimePicker = false;
    },
    chooseLXUser() {
      let _this = this;
      console.log("开始获取蓝信通讯录");
      lx.chooseReceiver({
        maxCount: 1, // 最大选人数
        pickBuddyFlag: 0x02, // 0x01 :常用联系人; 0x02 :组织通讯录
        success: function (res) {
          //res 为选好的人员信息列表
          console.log(res);
          if (res) {
            let arr = res.map((item) => item.userUniId);
            let nameArr = res.map((item) => item.name);
            //_this.form.jobNumber = arr.join(',')
            _this.form.declarer = nameArr.join(",");
            _this.chooseUser = nameArr.join(",");
          }
        },
      });
    },
    submit() {
      this.$router.push({ path: "/problem/search/result", query: this.form });
    },
    timeFormat(time) {
      // 时间格式化 2019-09-08
      let year = time.getFullYear();
      let month = time.getMonth() + 1;
      let day = time.getDate();
      if (month < 10) month = "0" + month;
      if (day < 10) day = "0" + day;
      return year + "-" + month + "-" + day;
    },
  },
};
</script>

<style lang="less" scoped>
.my_search {
  ::v-deep .van-checkbox__label {
    font-size: 14px;
    color: #646566;
  }
}
</style>
