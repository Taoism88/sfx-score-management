<template>
  <div class="addApply">
    <div class="content">
      <div>
        <van-sticky>
          <van-notice-bar left-icon="volume-o" text="请按照提示信息认真填写" />
        </van-sticky>
        <van-form validate-first ref="form">
          <van-field
            readonly
            required
            name="pickerDevice"
            v-model="form.name"
            label="姓名"
            placeholder="请输入姓名"
          />
          <van-field
            readonly
            required
            name="pickerDevice"
            v-model="form.dept"
            label="部门"
          />
          <van-field
            readonly
            required
            name="pickerDevice"
            v-model="form.workNumber"
            label="工号"
            placeholder="请输入工号"
          />
          <div class="promiseInfo1">
            <h3>温馨提示</h3>
            <p>
              申请充电桩权限之前，请先于微信小程序<span style="color: red"
                >“润宝快充”</span
              >进行注册，并且手机号需和上航e办的权限申请手机号保持一致。
            </p>
          </div>
          <van-field
            required
            name="pickerDevice"
            v-model="form.phone"
            label="手机号码"
            placeholder="请输入手机号码"
            right-icon="records"
          />
          <van-cell class="left_cell">
            <template #title> <span class="custom-title">车牌</span></template>
          </van-cell>
          <car-plate-keyboard
            @submit="carPlateConfirm"
            :value="form.carCord"
          ></car-plate-keyboard>
          <van-cell class="left_cell">
            <template #title>
              <span class="custom-title">行驶证照片</span>
            </template>
            <template #right-icon>
              <span>{{ num }}/1</span>
            </template>
          </van-cell>
          <van-field name="uploader" label="">
            <template #input>
              <van-uploader
                v-model="imageList"
                :max-count="1"
                :max-size="maxSize"
                @oversize="oversize"
                :after-read="afterRead"
                :before-delete="beforeDelete"
                :before-read="beforeRead"
              >
              </van-uploader>
            </template>
          </van-field>
          <div style="padding: 10px; background-color: #fff">
            <van-progress
              :percentage="progressPercentage"
              stroke-width="8"
              pivot-text=""
            ></van-progress>
          </div>
        </van-form>
      </div>
      <div class="line" />
      <div class="promiseInfo">
        <van-checkbox
          v-model="form.promise"
          checked-color="#ee0a24"
          style="margin: 10px"
          >我承诺</van-checkbox
        >
        <p>
          1.新能源充电车位仅供新能源汽车充电使用，充电时间为<span
            style="color: red"
            >工作日期间的8:00-18:00，</span
          >严禁非新能源汽车停放使用。
        </p>
        <p>
          2.充电时应将公司车辆通行证放置前风挡玻璃显著位置。新能源充电完成后应立即驶离，方便其他有需求的同事进行充电。
        </p>
        <p>
          3.新能源充电应严格按照操作流程使用，严禁故意破坏、损毁新能源充电设备设施,如人为发生损坏，费用自行承担。
        </p>
        <p>
          4.若新能源充电时发现设备损坏或设备存在漏电等安全隐患时，请立即与维修管理人员联系，严禁擅自维修新能源充电设备。
        </p>
        <p>5.愿意接受所在园区车辆管理部门的引导、劝告和管理。</p>
        <p style="color: red; font-size: 16px; font-weight: 550">
          6.若拒不按照上述承诺执行，将关闭龙华园区新能源充电桩使用权限。
        </p>
      </div>
      <div class="line" />
    </div>
    <div class="opt">
      <van-button
        block
        type="info"
        native-type="button"
        :loading="btnLoading"
        loading-text="加载中..."
        @click="submit"
        >提交
      </van-button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { sysId } from "../../../project.config";
import { Toast } from "vant";
import network from "../../utils/network";
import routeTo from "../../utils/routeTo";
import CarPlateKeyboard from "@/components/commom/CarPlateKeyBoard.vue";

export default {
  name: "Create",
  components: { CarPlateKeyboard },
  data() {
    return {
      btnLoading: false,
      form: {
        name: "",
        dept: "",
        workNumber: "",
        phone: "",
        carCord: "", //车牌号码
      },
      orgInfo: "",
      num: 0,
      uploadSuccess: true,
      userId: "",
      imageList: [],
      applicationId: "",
      progressShow: false,
      progressPercentage: 0,
    };
  },
  created() {
    const a = JSON.parse(sessionStorage.getItem("lxInfo"));
    this.userId = JSON.parse(sessionStorage.getItem("userDetail")).userId;
    this.orgInfo = JSON.parse(
      sessionStorage.getItem("lxInfoOrg")
    )[0].ancestorDepartments;
    this.form.dept = this.orgInfo[1].name;
    const bb = [];
    JSON.parse(
      sessionStorage.getItem("lxInfoOrg")
    )[0].ancestorDepartments.forEach((item) => {
      bb.push(item.name);
    });
    const obj = {
      name: a.name,
      dept: `${this.orgInfo[1].name}-${this.orgInfo[0].name}`,
      workNumber: a.employeeNumber,
    };
    this.form = { ...this.form, ...obj };
  },
  watch: {},
  methods: {
    submit() {
      this.btnLoading = true;
      const load = Toast.loading({
        message: "加载中...",
        forbidClick: true,
        loadingType: "spinner",
      });
      this.$refs.form
        .validate()
        .then(() => {
          if (this.testPhone(this.form.phone)) {
            if (this.imageList.length > 0) {
              if (this.form.promise) {
                const submitObj = {
                  creatorCode: this.form.workNumber,
                  dept: this.form.dept,
                  userId: this.userId,
                  stringMap: this.form,
                  applicationIds: [
                    {
                      cid: this.applicationId,
                    },
                  ],
                };
                delete submitObj.stringMap.promise;
                this.addOrEditForm(submitObj)
                  .then((res) => {
                    load.clear();
                    this.btnLoading = false;
                    if (res.code === 200) {
                      Toast.success({
                        duration: 2000,
                        forbidClick: true,
                        message: res.msg + "，即将返回",
                      });
                      setTimeout(() => {
                        // routeTo({
                        //   level: 'firstRoute',
                        //   info: {
                        //     pageName: 'myIndex'
                        //   }
                        // })
                        this.$router.replace("/home");
                      }, 1000);
                    } else {
                      Toast.fail({
                        duration: 2000,
                        forbidClick: true,
                        message: res.msg,
                      });
                    }
                  })
                  .catch(() => {
                    load.clear();
                    this.btnLoading = false;
                    Toast.fail({
                      duration: 1000,
                      forbidClick: true,
                      message: "系统故障，请联系信息化中心",
                    });
                  });
              } else {
                this.btnLoading = false;
                Toast.fail({
                  duration: 2000,
                  forbidClick: true,
                  message: "请阅读承诺提示",
                });
              }
            } else {
              this.btnLoading = false;
              Toast.fail({
                duration: 1000,
                forbidClick: true,
                message: "请上传行驶证照片",
              });
            }
          } else {
            this.btnLoading = false;
            Toast.fail({
              duration: 1000,
              forbidClick: true,
              message: "请填写正确的手机号码",
            });
          }
        })
        .catch(() => {
          this.btnLoading = false;
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: "请填写必填项",
          });
        });
    },
    arrayJoin(arr) {
      if (!arr) {
        return "";
      } else if (arr.length === 1) {
        return arr[0];
      } else {
        return arr.join(",");
      }
    },
    addOrEditForm(form, file) {
      return network.post("/system/chargingPile/insert", form, file);
    },
    carPlateConfirm(value) {
      this.form.carCord = value;
    },
    testPhone(num) {
      return /^(?:(?:\+|00)86)?1(?:(?:3[\d])|(?:4[5-79])|(?:5[0-35-9])|(?:6[5-7])|(?:7[0-8])|(?:8[\d])|(?:9[1589]))\d{8}$/.test(
        num
      );
    },
    testCarNum(str) {
      return /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(
        str
      );
    },
    maxSize(file) {
      console.log(file.size);
      return file.size >= 10 * 1024 * 1024;
    },
    oversize() {
      Toast("文件大小不能超过5M");
    },
    afterRead(file) {
      this.imageList = [];
      this.progressShow = true;
      let fd = new FormData();
      fd.append("multipartFiles", file.file);
      fd.append(
        "userId",
        JSON.parse(sessionStorage.getItem("userDetail")).userId
      );
      // let config = {
      // 	headers: { //添加请求头
      // 		"Content-Type": "multipart/form-data"
      // 	},
      // };
      axios({
        url: `/system/application/upload/file?sysid=${sysId}`,
        method: "post",
        headers: {
          Authorization: "Bearer " + sessionStorage.getItem("token"),
          "Content-Type": "multipart/form-data",
        },
        data: fd,
        onUploadProgress: function (progressEvent) {
          //原生获取上传进度的事件
          if (progressEvent.lengthComputable) {
            //属性lengthComputable主要表明总共需要完成的工作量和已经完成的工作是否可以被测量
            //如果lengthComputable为false，就获取不到progressEvent.total和progressEvent.loaded
            this.progressPercentage =
              (progressEvent.loaded / progressEvent.total) * 100; //实时获取上传进度
          }
        },
      }).then((res) => {
        if (res.data.code == 200) {
          this.applicationId = res.data.data[0].cid;
          this.progressPercentage = 100;
          this.imageList.push(file);
          Toast("上传文件成功");
        } else {
          Toast(res.msg);
          this.imageList = [];
        }
      });
      // network.post("/system/application/upload/file", fd, config).then((res) => {
      // 	if (res.code == 200) {
      // 		this.applicationId = res.data[0].cid
      // 		this.imageList.push(file)
      // 		Toast("上传文件成功")
      // 	} else {
      // 		Toast(res.msg)
      // 		this.imageList = []
      // 	}
      // })
    },
    beforeDelete(file, detail) {
      setTimeout(() => {
        this.imageList.splice(detail.index, 1);
        this.progressPercentage = 0;
        Toast("删除文件成功");
      }, 500);
    },
    beforeRead(file) {
      console.log(file);
      console.log("=========", file.type);
      return file.type.indexOf("image") > -1;
    },
  },
};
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

  .promiseInfo1 {
    display: flex;
    flex-direction: column;
    padding: 10px;
    background-color: #fff;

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

  .plateipd {
    clear: both;
    background: #fff;

    ul {
      clear: both;
      overflow: hidden;
      zoom: 1;
      list-style-type: none;
      display: block;
      list-style-type: disc;
      margin-inline-start: 0px;
      margin-inline-end: 0px;

      li {
        display: inline;
        list-style: none;
        float: left;
        width: 11.5%;
        padding: 4px 0.5%;
        height: 44px;
        line-height: 44px;
        text-align: center;

        a {
          border: 0;
          width: 100%;
          height: 44px;
          font-size: 22px;
          border: 1px #d2d1d7 solid;
          display: inline-block;
          color: #000;
          background-color: #fff;

          &:link {
            text-decoration: none;
          }

          &:a:active {
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
          }
        }
      }
    }
  }

  .custom-title::before {
    position: absolute;
    left: 4px;
    color: #ee0a24;
    font-size: 14px;
    content: "*";
  }

  ::v-deep .van-field__right-icon .van-icon {
    color: #7ba2fa !important;
  }

  .progress {
    padding: 10px;
    background-color: #fff;
  }
}
</style>
