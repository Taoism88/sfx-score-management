<template>
  <div class="detail">
    <!--    <div id="nav">
          <nav-route-bar title="状态" back-path="/"></nav-route-bar>
        </div>-->
    <van-skeleton title avatar :row="10" :loading="skeletonLoading">
      <div class="problem-item auto_scroll">
        <div class="problem_user">
          <div class="left_user" @click="showBlueCard(item)">
            <div class="avtar">
              <van-image radius="5" width="34" height="34" :src="lxMediaUrl"></van-image>
            </div>
            <div>
              <div class="info">{{ item.name }}</div>
              <div class="unit">{{ item.dept }}</div>
            </div>
          </div>
          <div class="status">
            <span>{{ getStatus(item.ticketStatus) }}</span>
          </div>
        </div>
        <div class="problem_desc">
          <div class="desc_item">
            <div class="desc_title">申请时间:</div>
            <div class="desc_val">{{ formatTime(item.createTime) }}</div>
          </div>
          <div class="desc_item">
            <div class="desc_title">离沪原因:</div>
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
              <van-step :class="getClass(step.taskStatus)" :key="'step' + index">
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
                    <span class="action_status" v-if="step.taskStatus === 1">待受理</span>
                    <span class="action_status" v-if="step.taskStatus === 2">已受理</span>
                    <span class="action_status" v-if="step.taskStatus === 3">已指派</span>
                    <span class="action_status" v-if="step.taskStatus === 4">待接单</span>
                    <span class="action_status" v-if="step.taskStatus === 5">已转派</span>
                    <span class="action_status" v-if="step.taskStatus === 6">已接单</span>
                    <span class="action_status" v-if="step.taskStatus === 7">已完单</span>
                    <span class="action_status" v-if="step.taskStatus === 8">已评价</span>
                    <span class="action_time">
                      {{ formatTime(step.createTime) }}
                    </span>
                  </div>
                  <div class="user_step">
                    <div class="contact" v-if="step.createUserName">
                      <span>{{ step.createUserName.substring(0, 1) }}</span>
                    </div>
                    <van-icon v-else name="user-circle-o" size="30" color="#e8e8e8"></van-icon>
                    <div class="user_step_userinfo">
                      <div class="info">
                        {{
                            step.createUserName + '(' + step.currentTaskUser + ')'
                        }}
                      </div>
                      <div class="unit">{{ '工程师' }}</div>
                    </div>
                  </div>
                  <div class="comment">
                    <div style="padding-bottom: 5px; word-break: break-all">
                      <span>{{ step.comment }}</span>
                    </div>
                    <div class="img-box">
                      <van-image class="image" width="100" alt="" height="100"
                        v-for="(item, index) in step.buFileInfoList" :key="'images' + index" :src="item.url"
                        @click="showImage(step.buFileInfoList, index)" />
                    </div>
                  </div>
                  <div class="estimate_time" v-if="step.taskStatus === 6">
                    <div>
                      <span class="success_txt">预计开始：</span><span>{{ item.predictStartTime }}</span>
                    </div>
                    <div>
                      <span class="success_txt">预计结束：</span><span>{{ item.predictEndTime }}</span>
                    </div>
                  </div>
                  <div class="star" v-if="step.taskStatus === 8">
                    <div>
                      <span class="success_txt">技术能力</span>
                      <van-rate v-model="item.technicalSkills" :size="25" color="#ffd21e" void-icon="star"
                        void-color="#eee" readonly />
                    </div>
                    <div>
                      <span class="success_txt">服务态度</span>
                      <van-rate v-model="item.serviceAttitude" :size="25" color="#ffd21e" void-icon="star"
                        void-color="#eee" readonly />
                    </div>
                    <div>
                      <span class="success_txt"> 响应速度</span>
                      <van-rate v-model="item.respondingSpeed" :size="25" color="#ffd21e" void-icon="star"
                        void-color="#eee" readonly />
                    </div>
                  </div>
                </div>
              </van-step>
            </template>
          </van-steps>
          <van-empty v-show="item.processSteps == null || item.processSteps.length <= 0" description="暂无流程记录">
            <template #image>
              <img alt="" :src="require('@/assets/images/empty-image-default.png')" />
            </template>
          </van-empty>
          <div style="height: 10px; /*background: rgba(234, 232, 232, 0.5);*/"></div>
        </div>
        <div class="btn_bg" v-show="'1,2,3,4,5'.indexOf(item.ticketStatus)"></div>
      </div>
      <div class="vanbtn" v-if="showBtn('1')">
        <van-button class="sticky_btn" block plain type="info" native-type="button" @click="accept">受理
        </van-button>
      </div>

      <div class="vanbtn" v-if="showBtn('2,3,4')">
        <van-button class="sticky_btn" block plain native-type="button" @click="
          handle([2, 4].includes(item.ticketStatus) ? 'complete' : 'receive')
        ">
          {{ [2, 4].includes(item.ticketStatus) ? '完单' : '接单' }}
        </van-button>
        <van-button class="sticky_btn" block plain native-type="button" v-if="showTransferAndAssignBtn(true)"
          @click="transfer('assign')">指派
        </van-button>
        <van-button class="sticky_btn" block plain native-type="button" v-if="showTransferAndAssignBtn()"
          @click="transfer('transfer')">转派
        </van-button>
      </div>
      <div class="vanbtn" v-if="
        item.ticketStatus == 5 &&
        (item.createUser == currUser || item.jobNumber == currUser)
      ">
        <van-button class="sticky_btn" block plain native-type="button" @click="handle('appraise')">评价
        </van-button>
      </div>
      <van-image-preview v-model="showPreview" :images="imageList" :start-position="startPosition" />
    </van-skeleton>
  </div>
</template>

<script>
import { Toast } from 'vant'
import { detail, accept } from '@/api/Problem'
import { getCurrUser, genUuid, TASK_DEFINE_KEY } from '@/utils'
import moment from 'moment'
import { mapGetters } from 'vuex'
import { getAccessToken } from '@/api/LXApi'
import projectConfig from '../../../project.config.js'
import network from '../../utils/network'

export default {
  name: 'Detail',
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
      lxMediaUrl: 'https://comac.e.lanxin.cn/cgi-bin/media/downfromserver'
    }
  },
  computed: {
    ...mapGetters(['lxInfo'])
  },
  activated() {
    this.id = this.$route.params.id
    this.params = this.$route.query
    this.getData()
  },
  deactivated() {
    this.item = {}
    this.skeletonLoading = true
  },
  created() {
    this.id = this.$route.params.id
    const a = JSON.parse(localStorage.getItem('lxInfo'))
    this.lxMediaUrl = a.avatarPath
    this.getData()
  },
  methods: {
    genUuid,
    getData() {
      network
        .post('/depart/approve/app/query', {
          id: this.id
        })
        .then((res) => {
          if (res.code === 200) {
            this.item = res.rows[0]
            this.item.technicalSkills = parseInt(this.item.technicalSkills)
            this.item.serviceAttitude = parseInt(this.item.serviceAttitude)
            this.item.respondingSpeed = parseInt(this.item.respondingSpeed)
            if (this.item && this.item.buFileInfoList) {
              //this.imageList = []
              //转化文件流为图片格式
              this.preview(this.item.buFileInfoList, 'url')
            }
            if (this.item.processSteps && this.item.processSteps.length > 0) {
              this.item.processSteps.forEach((step) => {
                this.preview(step.buFileInfoList, 'url')
              })
            }
            this.skeletonLoading = false
          }
        })
        .catch((reason) => {
          console.log(reason)
        })

      getAccessToken().then((res) => {
        this.accessToken = res.msg
      })
    },
    /*受理*/
    accept() {
      accept(getCurrUser(), {
        taskId: this.item.processTask.id,
        comment: '我们会尽快联系工程师处理，请耐心等待。',
        busId: this.item.id,
        userId: getCurrUser()
      }).then((value) => {
        this.getData()
        Toast.success({
          duration: 1000,
          forbidClick: true,
          message: '保存成功'
        })
      })
    },
    /*处理接单 转派 指派*/
    handle(type) {
      this.$router.push({
        path: '/problem/handle',
        query: {
          type: type,
          taskId: this.item.processTask ? this.item.processTask.id : null,
          busId: this.item.id
        }
      })
    },
    transfer(type) {
      this.$router.push({
        path: '/problem/transfer',
        query: {
          type: type,
          taskId: this.item.processTask.id,
          busId: this.item.id
        }
      })
    },
    getClass(step_status) {
      if (step_status === 2) return 'wait_step'
      if (step_status === 3) return 'transfer_step'
      if (step_status === 4) return 'wait_step'
      if (step_status === 5) return 'transfer_step'
      if (step_status === 6) return 'receive_step'
      if (step_status === 7) return 'complete_step'
      if (step_status === 8) return 'appraise_step'
    },
    getIcon(step_status) {
      if (step_status === 2) return 'more'
      if (step_status === 3) return 'share'
      if (step_status === 4) return 'more'
      if (step_status === 5) return 'share'
      if (step_status === 6) return 'checked'
      if (step_status === 7) return 'checked'
      if (step_status === 8) return 'thumb-circle'
    },
    copy(text) {
      let textArea = document.createElement('textarea')
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      try {
        const successful = document.execCommand('copy')
        if (!successful) console.error('该浏览器不支持自动复制')
        Toast.success({
          duration: 1000,
          forbidClick: true,
          message: '复制成功'
        })
      } catch (err) {
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: '复制失败'
        })
        console.error(err)
      }
      document.body.removeChild(textArea)
      textArea = null
    },
    showBtn(status) {
      let statusFlag = status.indexOf(this.item.ticketStatus) > -1

      let flag =
        this.item &&
        this.item.processTask &&
        this.item.processTask.assignee &&
        this.item.processTask.assignee.indexOf(getCurrUser()) > -1

      return statusFlag && flag
    },
    showTransferAndAssignBtn(last) {
      let processTask = this.TASK_DEFINE_KEY.includes(
        this.item.processTask.taskDefinitionKey
      )
      let ifLast = true
      if (last) {
        //更具参数是是否隐藏最后一个流程环节指派按钮 则返回false
        ifLast =
          this.item.processTask.taskDefinitionKey !==
          this.TASK_DEFINE_KEY[this.TASK_DEFINE_KEY.length - 1]
      }

      return processTask && ifLast
    },
    getStatus(status) {
      if (status == 1) return '待受理'
      if (status == 2) return '已受理'
      if (status == 3) return '待接单'
      if (status == 4) return '已接单'
      if (status == 5) return '待评价'
      if (status == 6) return '已完结'
    },
    formatTime(val) {
      return moment(val).format('YYYY-MM-DD HH:mm:ss')
    },
    preview(buFileInfoList, property) {
      if (buFileInfoList && buFileInfoList.length <= 0) return
      for (let i = 0; i < buFileInfoList.length; i++) {
        let file = buFileInfoList[i]
        this.$set(
          file,
          property,
          this.baseFilePath +
          '/' +
          file.filePath.substring(0, 8) +
          '/' +
          file.filePath.substring(8)
        )
      }
    },
    showImage(fileList, index) {
      this.imageList = fileList.map((file) => file.url)
      this.startPosition = index
      this.showPreview = true
    },
    getTypeName(arr, id) {
      if (!arr) return
      let find = arr.find((item) => item.id == id)
      if (find) {
        return find.name
      } else {
        return ''
      }
    },
    showBlueCard(item) {
      // console.log('dakai lanmingpian')
      // console.log(item.phoneNumber)
      // lx.showBlueCard({
      //   mobile: item.phoneNumber,
      //   userUniId: item.userUniId,
      //   success: function (res) {
      //     console.log(res)
      //   },
      //   fail: function (res) {
      //     console.log('调用失败m')
      //     console.log(res)
      //   }
      // })
      /*      lx.ready(function () {
            console.log('======ready showBlueCard---')
            // config信息验证后会执行ready方法，所有接口调用都必须在config接口获得结果之后，config是一个客户端的异步操作，所以如果需要在页面加载时就调用相关接口，则须把相关接口放在ready函数中调用来确保正确执行。对于用户触发时才调用的接口，则可以直接调用，不需要放在ready函数中。

            lx.showBlueCard({
              mobile: item.phoneNumber,
              userUniId: item.userUniId,
              success: function (res) {
                console.log(res)
              },
              fail: function (res) {
                console.log('调用失败m')
                console.log(res)
              }
            })

          });

          lx.error(function (res) {
            console.log('lax-----erorr')
            console.log(res)
            // config信息验证失败会执行error函数，如签名过期导致验证失败，具体错误信息可以打开config的debug模式查看，也可以在返回的res参数中查看。
          });

          lx.config({
            debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来。
            appId:  projectConfig.appid, // 必填，公众号的唯一标识
            timestamp: new Date().getTime(), // 必填，生成签名的时间戳
            nonceStr: new Date().getTime(), // 必填，生成签名的随机串
            signature: new Date().getTime(),// 必填，签名
            jsApiList: [] // 必填，需要使用的JS接口列表
          });*/
    }
  }
}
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
    .success_txt+div {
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
