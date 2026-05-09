<template>
  <div class="detail">
    <van-skeleton title avatar :row="10" :loading="skeletonLoading">
      <div class="problem-item auto_scroll">
        <div class="problem_user">
          <div class="left_user" @click="showBlueCard(item)">
            <div class="avtar">
              <van-image
                radius="5"
                width="34"
                height="34"
                :src="lxMediaUrl"
              ></van-image>
            </div>
            <div>
              <div class="info">{{ item.name }}</div>
              <div class="unit">{{ item.dept }}</div>
            </div>
          </div>
          <div class="status" v-if="item.processSteps?.length > 0">
            <span>{{
              getStatus(
                item.processSteps[item.processSteps.length - 1].taskStatus
              )
            }}</span>
          </div>
        </div>
        <div class="problem_desc">
          <div class="desc_item">
            <div class="desc_title">数据编号:</div>
            <div class="desc_val">{{ item.code }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">联系电话:</div>
            <div class="desc_val">{{ item.phone }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">所在城市:</div>
            <div class="desc_val">{{ item.workCity }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">政治面貌:</div>
            <div class="desc_val">{{ item.politicStatus }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">到达地点:</div>
            <div class="desc_val">{{ item.arrivePlace }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">途径地点:</div>
            <div class="desc_val">{{ item.viaPlace }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">申请时间:</div>
            <div class="desc_val">{{ formatTime(item.createTime) }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">离沪事由:</div>
            <div class="desc_val">
              {{ item.reason }}
              <van-tag type="warning">{{ item.reasonDetail }}</van-tag>
            </div>
          </div>
          <div class="desc_item">
            <div class="desc_title">计划离开时间:</div>
            <div class="desc_val">{{ item.planLeaveTime }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">出行方式:</div>
            <div class="desc_val">
              {{ item.leaveTrafficStatus }}
              <van-tag type="success"> {{ item.leaveTrafficInfo }}</van-tag>
            </div>
          </div>
          <div class="desc_item">
            <div class="desc_title">计划返回时间:</div>
            <div class="desc_val">{{ item.planReturnTime }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">返回方式:</div>
            <div class="desc_val">
              {{ item.returnTrafficStatus }}
              <van-tag type="success"> {{ item.returnTrafficInfo }}</van-tag>
            </div>
          </div>
        </div>
        <div style="height: 10px"></div>
        <div class="process_steps" style="">
          <van-steps direction="vertical" :active="99">
            <template v-for="(step, index) in item.processSteps">
              <van-step
                :class="getClass(step.taskStatus)"
                :key="`step${index}`"
              >
                <template #finish-icon>
                  <div class="icon_bg">
                    <div class="action_icon">
                      <van-icon :name="getIcon(step.taskStatus)"></van-icon>
                    </div>
                  </div>
                </template>
                <div class="step_info">
                  <div class="sanjiao"></div>
                  <div class="status_txt">
                    <span class="action_status">{{
                      getStatus(step.taskStatus)
                    }}</span>
                    <span class="action_time">
                      {{ formatTime(step.createTime) }}
                    </span>
                  </div>
                  <div class="user_step">
                    <van-icon
                      name="user-circle-o"
                      size="30"
                      color="#e8e8e8"
                    ></van-icon>
                    <div class="user_step_userinfo">
                      <div class="info" v-if="step.taskStatus === 0">
                        申请人：{{ step.createUserName }}({{
                          step.currentTaskUser
                        }})
                      </div>
                      <div class="info" v-else-if="step.taskStatus === 8">
                        已完成：{{ step.createUserName }}({{
                          step.currentTaskUser
                        }})
                      </div>
                      <div class="info" v-else>
                        审批人：{{ step.createUserName }}({{
                          step.currentTaskUser
                        }})
                      </div>
                    </div>
                  </div>
                  <div class="comment">
                    <div style="padding-bottom: 5px; word-break: break-all">
                      <span>{{ step.comment }}</span>
                    </div>
                    <div class="img-box">
                      <van-image
                        class="image"
                        width="100"
                        alt=""
                        height="100"
                        v-for="(item, index) in step.buFileInfoList"
                        :key="'images' + index"
                        :src="item.url"
                        @click="showImage(step.buFileInfoList, index)"
                      />
                    </div>
                  </div>
                </div>
              </van-step>
            </template>
          </van-steps>
          <van-empty
            v-show="item.processSteps == null || item.processSteps.length <= 0"
            description="暂无流程记录"
          >
            <template #image>
              <img
                alt=""
                :src="require('@/assets/images/empty-image-default.png')"
              />
            </template>
          </van-empty>
          <div
            style="height: 10px; /*background: rgba(234, 232, 232, 0.5);*/"
          ></div>
        </div>
        <div
          class="btn_bg"
          v-show="'1,2,3,4,5'.indexOf(item.ticketStatus)"
        ></div>
      </div>
      <div class="vanbtn" v-if="isShowButton && item.approveStatus != -1">
        <template v-if="item.processSteps?.length - 1 === 1">
          <van-button
            class="sticky_btn"
            block
            plain
            native-type="button"
            @click="approve('complete', '2', '二级响应')"
            >二级响应
          </van-button>
          <van-button
            class="sticky_btn"
            block
            plain
            native-type="button"
            @click="approve('complete', '3', '其他响应')"
            >其他响应
          </van-button>
        </template>
        <template v-else>
          <van-button
            class="sticky_btn"
            block
            plain
            native-type="button"
            @click="approve('complete', '', '同意')"
            >同意
          </van-button>
        </template>
        <van-button
          class="sticky_btn"
          block
          plain
          native-type="button"
          @click="showRejectComment = true"
          v-if="showRejectButton"
        >
          驳回
        </van-button>
        <van-button
          class="sticky_btn"
          block
          plain
          native-type="button"
          @click="approve('reject', '-1', '驳回')"
          v-else
          >驳回
        </van-button>
      </div>
    </van-skeleton>
    <van-dialog
      v-model="showRejectComment"
      title="驳回原因"
      @cancel="showRejectCommentCancel"
      @confirm="reject('reject', '-1', '')"
      showConfirmButton
      showCancelButton
    >
      <van-field
        v-model="rejectComment"
        placeholder="请输入驳回原因"
        rows="3"
        autosize
        type="textarea"
      />
    </van-dialog>
  </div>
</template>

<script>
import { Toast } from "vant";
import { detail, accept } from "@/api/Problem";
import { getCurrUser, genUuid, TASK_DEFINE_KEY } from "@/utils";
import moment from "moment";
import { mapGetters } from "vuex";
import { getAccessToken } from "@/api/LXApi";
import projectConfig from "../../../project.config.js";
import network from "../../utils/network";

export default {
  name: "Detail",
  components: {},
  data() {
    return {
      baseFilePath: process.env.VUE_APP_FILE_API,
      currUser: getCurrUser(),
      skeletonLoading: true,
      btnLoading: false,
      item: {},
      params: {},
      id: null,
      TASK_DEFINE_KEY: TASK_DEFINE_KEY,
      showPreview: false,
      imageList: [],
      startPosition: 0,
      systemTypeList: [],
      faultTypeList: [],
      accessToken: null,
      lxMediaUrl: "https://comac.e.lanxin.cn/cgi-bin/media/downfromserver",
      isShowButton: false,
      showRejectComment: false,
      rejectComment: "",
      showRejectButton: false,
    };
  },
  computed: {
    ...mapGetters(["lxInfo"]),
  },
  activated() {},
  deactivated() {
    this.item = {};
    this.skeletonLoading = true;
  },
  created() {
    this.id = this.$route.query.params.id;
    this.isShowButton = this.$route.query.params.delForm == "opt";
    const a = JSON.parse(localStorage.getItem("lxInfo"));
    this.lxMediaUrl = a.avatarUrl;
    if (this.isShowButton) {
      this.getTodoDetail();
    } else {
      this.getApplyDeatil();
    }
  },
  methods: {
    genUuid,
    getTodoDetail() {
      network
        .post(`/depart/approve/detail/${this.id}`, {
          taskId: this.$route.query.params.taskId,
        })
        .then((res) => {
          if (res.code === 200) {
            this.item = res.data;
            if (
              this.item.approveStatus != -1 &&
              this.$route.query.params.delForm == "opt"
            ) {
              this.item.processSteps.push({
                createUserName: this.item.processTask.assignee,
                currentTaskUser: this.item.processTask.assigneeName,
                taskStatus: 6,
              });
            }
            if (this.item.processTask.name == "防控审核（谭天等）") {
              this.showRejectButton = true;
            }
            this.skeletonLoading = false;
          }
        })
        .catch((reason) => {
          console.log(reason);
        });
    },
    getApplyDeatil() {
      Promise.all([
        network.post(`/depart/approve/detail/${this.id}`, {}),
        network.post(`/depart/approve/userDetail/${this.id}`),
      ])
        .then((res) => {
          if (res[0].code === 200 && res[1].code === 200) {
            this.item = res[0].data;
            let arr = [];
            if (this.item.approveStatus != -1) {
              this.item.processSteps.push({
                createUserName: res[1].data.processTask
                  ? res[1].data.processTask.assignee
                  : "流程已结束",
                currentTaskUser: res[1].data.processTask
                  ? res[1].data.processTask.assigneeName
                  : "祝你一路顺风！",
                taskStatus: res[1].data.processTask ? 6 : 8,
              });
            }
            this.skeletonLoading = false;
          }
        })
        .catch((reason) => {
          console.log(reason);
        });
    },
    approve(type, level, ctx) {
      network
        .post(
          `/depart/approve/${
            JSON.parse(localStorage.getItem("lxInfo")).employeeNumber
          }/${type}`,
          {
            taskId: this.$route.query.params.taskId,
            id: this.id,
            dept: this.item.dept,
            name: this.item.name,
            responseLevel: level,
            stepStatus: this.item.processTask.name,
            comment: ctx,
            workNumber: this.item.workNumber,
          }
        )
        .then((res) => {
          console.log(res);
          if (res.code === 200) {
            Toast.success(res.msg);
            this.$router.go(-1);
          }
        });
    },
    reject(type, level) {
      if (this.rejectComment) {
        network
          .post(
            `/depart/approve/${
              JSON.parse(localStorage.getItem("lxInfo")).employeeNumber
            }/${type}`,
            {
              taskId: this.$route.query.params.taskId,
              id: this.id,
              dept: this.item.dept,
              name: this.item.name,
              responseLevel: level,
              stepStatus: this.item.processTask.name,
              comment: this.rejectComment,
              workNumber: this.item.workNumber,
            }
          )
          .then((res) => {
            console.log(res);
            if (res.code === 200) {
              Toast.success(res.msg);
              this.$router.go(-1);
            }
          });
      } else {
        Toast("请输入驳回理由后再试！");
      }
    },
    showRejectCommentCancel() {
      this.showRejectComment = false;
    },
    getClass(step_status) {
      if (step_status == -1) return "reject_step";
      if (step_status == 0) return "wait_step";
      if ([1, 2, 3, 4].includes(step_status)) return "transfer_step";
      if (step_status == 5) return "complete_step";
      if (step_status == 6) return "opt_step";
      if (step_status == 8) return "finish_step";
    },
    getIcon(step_status) {
      if (step_status == -1) return "warning";
      if (step_status == 0) return "more";
      if ([1, 2, 3, 4].includes(step_status)) return "checked";
      if (step_status == 5) return "thumb-circle";
      if (step_status == 6) return "clock";
      if (step_status == 8) return "hot";
    },
    copy(text) {
      let textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        const successful = document.execCommand("copy");
        if (!successful) console.error("该浏览器不支持自动复制");
        Toast.success({
          duration: 1000,
          forbidClick: true,
          message: "复制成功",
        });
      } catch (err) {
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: "复制失败",
        });
        console.error(err);
      }
      document.body.removeChild(textArea);
      textArea = null;
    },
    showBtn(status) {
      let statusFlag = status.indexOf(this.item.ticketStatus) > -1;

      let flag =
        this.item &&
        this.item.processTask &&
        this.item.processTask.assignee &&
        this.item.processTask.assignee.indexOf(getCurrUser()) > -1;

      return statusFlag && flag;
    },
    showTransferAndAssignBtn(last) {
      let processTask = this.TASK_DEFINE_KEY.includes(
        this.item.processTask.taskDefinitionKey
      );
      let ifLast = true;
      if (last) {
        //更具参数是是否隐藏最后一个流程环节指派按钮 则返回false
        ifLast =
          this.item.processTask.taskDefinitionKey !==
          this.TASK_DEFINE_KEY[this.TASK_DEFINE_KEY.length - 1];
      }

      return processTask && ifLast;
    },
    getStatus(status) {
      if (status == -1) return "已驳回";
      if (status == 0) return "已提交";
      if (status == 1) return "防控审核";
      if (status == 2) return "支部书记审批";
      if (status == 3) return "总支书记审批";
      if (status == 4) return "业务领导审批";
      if (status == 5) return "疫情分管领导审批";
      if (status == 6) return "待审批";
      if (status == 8) return "已完成";
    },
    formatTime(val) {
      return moment(val).format("YYYY-MM-DD HH:mm:ss");
    },
    preview(buFileInfoList, property) {
      if (buFileInfoList && buFileInfoList.length <= 0) return;
      for (let i = 0; i < buFileInfoList.length; i++) {
        let file = buFileInfoList[i];
        this.$set(
          file,
          property,
          this.baseFilePath +
            "/" +
            file.filePath.substring(0, 8) +
            "/" +
            file.filePath.substring(8)
        );
      }
    },
    showImage(fileList, index) {
      this.imageList = fileList.map((file) => file.url);
      this.startPosition = index;
      this.showPreview = true;
    },
    getTypeName(arr, id) {
      if (!arr) return;
      let find = arr.find((item) => item.id == id);
      if (find) {
        return find.name;
      } else {
        return "";
      }
    },
    showBlueCard(item) {},
  },
};
</script>

<style lang="less" scoped>
.detail {
  height: 100%;
  width: 100%;
  position: relative;
  background: rgba(234, 232, 232, 0.5);
}

.auto_scroll {
  overflow: auto;
  height: calc(100vh - 46px);
  box-sizing: border-box;
}

.img-box {
  display: flex;
  flex-wrap: wrap;

  .image {
    border: 1px solid #ffffff;

    &:not(:last-child) {
      margin-right: 10px;
    }
  }
}

.btn_bg {
  height: 44px;
}

.vanbtn {
  z-index: 99;
  position: fixed;
  width: 100%;
  bottom: 0;
  display: flex;
  border-radius: 5px;
  background: rgba(234, 232, 232, 0.5);
}

.process_steps {
  text-align: left;

  ::v-deep .van-step__line {
    width: 3px;
    left: -17px;
    background-color: #ebedf0;
  }

  ::v-deep .van-steps {
    background: transparent;

    .van-step:last-child {
      .van-step__line {
        display: none;
      }
    }

    .van-step:after {
      border: none;
    }
  }

  .sanjiao {
    width: 0;
    height: 0;
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    border-left: 5px solid transparent;
    border-right: 5px solid white;
    position: absolute;
    left: -10px;
  }

  ::v-deep .van-step__circle-container {
    top: 24px;
  }
}

.icon_bg {
  display: flex;
  align-items: center;
  justify-content: center;
}

.transfer_step {
  .icon_bg {
    width: 20px;
    height: 20px;
    border-radius: 10px;
    background-color: #1989fa;

    .action_icon {
      color: #ffffff;
    }
  }

  .action_status {
    color: #1989fa;
  }
}

.wait_step {
  .action_icon {
    font-size: 20px;
    color: #e59350;
  }

  .action_status {
    color: #e59350;
  }
}

.opt_step {
  .action_icon {
    font-size: 20px;
    color: red;
  }

  .action_status {
    color: red;
  }
}

.reject_step {
  .action_icon {
    font-size: 20px;
    color: #000;
  }

  .action_status {
    color: #000;
  }
}

.receive_step {
  .action_icon {
    font-size: 20px;
    color: #1989fa;
  }

  .action_status {
    color: #1989fa;
  }
}

.complete_step {
  .action_icon {
    font-size: 20px;
    color: #07c160;
  }

  .action_status {
    color: #07c160;
  }
}

.appraise_step {
  .action_icon {
    font-size: 20px;
    color: #f5c677;
  }

  .action_status {
    color: #f5c677;
  }
}

.finish_step {
  .action_icon {
    font-size: 20px;
    color: #ff4405;
  }

  .action_status {
    color: #ff4405;
  }
}

.step_info {
  padding: 5px 10px 10px 15px;
  margin-left: 10px;
  background-color: #ffffff;
  border-radius: 5px;
  position: relative;

  .status_txt {
    padding: 6px 0 0 0;
    display: flex;
    justify-content: space-between;

    .action_status {
      text-align: left;
    }

    .action_time {
      color: rgba(0, 0, 0, 0.5);
      text-align: right;
    }
  }

  .user_step {
    display: flex;
    align-items: center;
    padding: 10px 0 10px 0;

    .user_step_userinfo {
      padding-left: 5px;
    }
  }

  .unit {
    color: rgba(16, 16, 16, 0.37);
    font-size: 12px;
  }

  .comment {
    padding-bottom: 5px;
    color: rgba(16, 16, 16, 0.37);
  }

  .estimate_time {
    :first-child {
      padding-bottom: 5px;
    }
  }

  .star {
    .success_txt + div {
      padding-left: 10px;
    }
  }
}

.contact {
  width: 30px;
  height: 30px;
  background: #9dd6f2;
  color: #ffffff;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;

  span {
    font-size: 16px;
  }
}
</style>
