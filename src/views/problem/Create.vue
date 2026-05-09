<template>
  <div>
    <div>
      <van-notice-bar
          left-icon="volume-o"
          text="常见故障解决方案"
          mode="link"
          :scrollable="false"
          @click="goPage"
      />
      <van-form validate-first @failed="onFailed" ref="form">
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
            v-model="form.dataNumber"
            label="数据编号"
            placeholder="请输入"
        />
        <van-field
            v-model="form.faultDesc"
            rows="3"
            autosize
            label="故障描述"
            type="textarea"
            placeholder="请输入故障描述"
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
            <image-upload :file-list.sync="form.buFileInfoList" :num.sync="num" :upload.sync="uploadSuccess"></image-upload>
          </template>
        </van-field>

        <div style="margin: 16px;">
          <van-button block type="info" native-type="button"
                      :loading="btnLoading"
                      loading-text="加载中..."
                      @click="submit">提交
          </van-button>
          <!--          <van-button block type="info" native-type="button"
                                @click="test">测试
                    </van-button>-->
        </div>
      </van-form>


      <van-popup v-model="showDevicePicker" position="bottom">
        <van-picker
            show-toolbar
            :columns="deviceColumns"
            @confirm="onConfirmDevice"
            @cancel="showDevicePicker = false">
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
    </div>
  </div>
</template>

<script>
import {Toast} from 'vant';
import ImageUpload from "@/components/commom/ImageUpload";

import {create, relationTree} from '@/api/Problem'
import {getCurrUser} from "@/utils";

export default {
  name: 'Create',
  components: {ImageUpload},
  data() {
    return {
      btnLoading: false,
      showDevicePicker: false,
      showFaultPicker: false,
      deviceColumns: [],
      faultColumns: [],
      num: 0,
      form: {
        equipmentType: null,
        equipmentTypeStr: null,
        notifierDept: null,
        faultType: null,
        faultTypeStr: null,
        dataNumber: null,
        faultDesc: null,
        buFileInfoList: []
      },
      imgLoading: false,
      uploadSuccess: true,
    }
  },
  created() {

    relationTree().then(res => {
      this.deviceColumns = res

    })
  },
  methods: {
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
    onFailed(errorInfo) {
      console.log('failed', errorInfo);
    },
    test() {
      console.log('开始时调用获取地理位置')
      lx.ready(function () {
        console.log('======ready---')
        // config信息验证后会执行ready方法，所有接口调用都必须在config接口获得结果之后，config是一个客户端的异步操作，所以如果需要在页面加载时就调用相关接口，则须把相关接口放在ready函数中调用来确保正确执行。对于用户触发时才调用的接口，则可以直接调用，不需要放在ready函数中。
        lx.chooseReceiver({
          maxCount: 5, // 最大选人数
          pickBuddyFlag: "0x02,0x01",// 0x01 :常用联系人; 0x02 :组织通讯录
          success: function (res) {
            //res 为选好的人员信息列表
            console.log(res)
          }
        });
      });

      lx.error(function (res) {
        console.log('lax-----erorr')
        console.log(res)
        // config信息验证失败会执行error函数，如签名过期导致验证失败，具体错误信息可以打开config的debug模式查看，也可以在返回的res参数中查看。
      });
      lx.config({
        debug: true, // 开启调试模式,调用的所有api的返回值会在客户端alert出来。
        appId: '101524', // 必填，公众号的唯一标识
        timestamp: new Date().getTime(), // 必填，生成签名的时间戳
        nonceStr: new Date().getTime(), // 必填，生成签名的随机串
        signature: new Date().getTime(),// 必填，签名
        jsApiList: [] // 必填，需要使用的JS接口列表
      });

    },
    submit() {
      const currUser = getCurrUser()
      if (!this.uploadSuccess) {
        Toast('请稍后提交，正在加紧上传中...')
        return;
      }
      this.btnLoading = true
      const load = Toast.loading({
        message: '加载中...',
        forbidClick: true,
        loadingType: 'spinner',
      });

      this.$refs.form.validate().then(() => {
        create(this.form, currUser).then(value => {
          load.clear()
          this.btnLoading = false

          this.$router.replace({
            path: '/home',
            query: {_t: (+new Date())}
          })
          Toast.success({
            duration: 2000,
            forbidClick: true,
            message: '保存成功'
          });
        }).catch(reason => {
          load.clear()
          this.btnLoading = false
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: '系统故障，请联系信息化中心'
          });
        })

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


    }
  }
}
</script>

<style lang="less" scoped>

</style>
