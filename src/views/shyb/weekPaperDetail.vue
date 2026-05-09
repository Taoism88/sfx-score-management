<template>
  <div class="pageContent">
    <div class="record_detail">
      <div class="info_card">
        <div class="case_tittle">{{ tittle }}</div>
        <!--基础信息卡片-->
        <BasicInfoCard :basic-info-data="basicInfoData"></BasicInfoCard>
        <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}">简报内容 </van-divider>
        <div v-for="(item, index) in contentArr" :key="index" class="contextInfo">
          <div class="title">
            <van-tag type="warning" size="large">{{ item.lebal }}</van-tag>
            <van-button type="danger" size="small" v-if="calIsShowButton" @click="editText(item)" style="border-radius: 4px">编辑</van-button>
          </div>
          <span v-html="item.context" class="text"> </span>
        </div>
        <template v-if="workTaskDTOS.length > 0">
          <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}">流程进度 </van-divider>
          <van-steps direction="vertical" :active="step">
            <template v-for="(step, index) in workTaskDTOS">
              <van-step class="gray" :key="index">
                <h3>{{ step.activitiName }}</h3>
                <p>任务人：{{ step.userName }}</p>
                <p>备注：{{ step.comment }}</p>
                <p>完成时间：{{ step.completeTime }}</p>
              </van-step>
            </template>
          </van-steps>
        </template>
        <template v-else>
          <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}">当前申请暂无流程 </van-divider>
          <van-empty image="network" description="暂无流程" />
        </template>
      </div>
      <van-dialog v-model="showAgreeComment" title="意见填写" @cancel="showAgreeComment = false" @confirm="confirmWeekPaper" showConfirmButton showCancelButton>
        <van-field v-model="comment" rows="3" autosize type="textarea" />
      </van-dialog>
    </div>
    <van-dialog v-model="showEditText" title="信息编辑" show-cancel-button @cancel="showEditText = false" @confirm="editTextConfirm">
      <quill-editor class="editor" v-model="contentText" ref="myQuillEditor" :options="editorOption"> </quill-editor>
    </van-dialog>
    <div class="vanbtn" v-if="calIsShowButton">
      <van-button class="reject" block plain native-type="button" @click="approve('false')">驳回 </van-button>
      <van-button class="agree" block plain native-type="button" @click="approve('true')">同意</van-button>
    </div>
  </div>
</template>

<script>
  import network from '../../utils/network'
  import {Toast, ImagePreview} from 'vant'
  import routeTo from '../../utils/routeTo'
  import BasicInfoCard from '../../components/commom/BasicInfoCard.vue'
  import BusinessInfoCard from '../../components/commom/BusinessInfoCard.vue'
  import signPromiseText from '../../components/tab/signPromiseText.vue'

  export default {
    name: 'recordDetail',

    components: {
      BasicInfoCard,
      BusinessInfoCard,
      [ImagePreview.Component.name]: ImagePreview.Component,
      signPromiseText
    },

    data() {
      return {
        userId: '',
        tittle: '',
        params: {},
        getData: {},
        workTaskDTOS: {},
        step: 0,
        creatorCode: 0, //操作人工号
        state: '', //办件总状态
        info: {}, //用户填写信息
        applyHouseDTO: {},
        showRejectComment: false,
        showAgreeComment: false,
        showFixPhoneNumberComment: false,
        rejectComment: '',
        comment: '',
        fixphoneNumber: '',
        processTask: {},
        basicInfoData: [],
        businessInfoData: [],
        fileList: [],
        contentArr: [],
        isFlag: '',
        calIsShowButton: false,
        showEditText: false,
        contentText: '',
        editorOption: {
          placeholder: '请输入',
          theme: 'snow',
          modules: {
            toolbar: {
              container: [
                ['bold', 'italic', 'underline', 'strike'], // 加粗 斜体 下划线 删除线
                [{script: 'sub'}, {script: 'super'}], // 上标/下标
                [{indent: '-1'}, {indent: '+1'}] // 缩进
              ]
            }
          }
        }
      }
    },
    computed: {
      //   isShowButton() {
      //     return this.$route.query.delForm === 'todo'
      //   }
    },
    created() {
      this.userId = JSON.parse(sessionStorage.getItem('userDetail')).userId
      this.params = this.$route.query
      //获取操作人工号
      this.getTodoDetail()
    },
    beforeDestroy() {
      this.loading = false
      Toast.clear()
    },

    methods: {
      getStatus(status) {
        if (status === 'REJECT') {
          return '已驳回'
        } else if (status === 'APPROVE' || status === 'APPLY') {
          return '审批中'
        } else if (status === 'COMPLETE') {
          return '已审批'
        } else {
          return '已提交'
        }
      },
      getName(names) {
        let name = ''
        for (let i = 0; i < names.length; i++) {
          name += names[i]
          if (i != names.length - 1) {
            name += '、'
          }
        }
        return name
      },
      getClass(status) {
        if (status === 'REJECT') {
          return 'red_state'
        } else if (status === 'APPROVE' || status === 'APPLY') {
          return 'orange_state'
        } else if (status === 'COMPLETE') {
          return 'green_state'
        } else {
          return 'blue_state'
        }
      },
      getIcon(step) {
        return 'checked'
      },
      getStepColor(step) {
        console.log(step)
        return '#67C23A'
      },

      getTodoDetail() {
        Toast.loading({
          message: '加载中...',
          forbidClick: true,
          loadingType: 'spinner',
          duration: 0
        })
        network
          .get(`/sh/weekMessage/app/selectTaskDetail?bizId=${this.params.id}`)
          .then((res) => {
            if (res.code === 200) {
              Toast.clear()
              this.getData = res.data
              if (this.$route.query.delForm === 'todo' && this.getData.processUser === sessionStorage.getItem('currUser')) {
                this.calIsShowButton = this.getData.status === '2' ? true : false
              }
              this.processTask = res.data.processTask
              let titleInfo = res.data.type === '3' ? '每周工作动态' : '每周主要信息'
              this.tittle = res.data.deptName + titleInfo
              if (res.data.processTask) {
                res.data.workTaskDTOS.push({
                  activitiName: res.data.processTask.name,
                  completeTime: '',
                  userName: ''
                })
              }
              this.workTaskDTOS = res.data.workTaskDTOS //流程步骤
              this.step = this.workTaskDTOS.length - 1
              this.contentArr = res.data.contentTree
              //提取基本信息
              this.basicInfoData = [
                {
                  key: '当前节点',
                  value: this.workTaskDTOS[this.workTaskDTOS.length - 1].activitiName
                },
                {
                  key: '填写人',
                  value: res.data.userNikeName
                },
                {
                  key: '工号',
                  value: res.data.userName
                },
                {
                  key: '简报填写截止时间',
                  value: res.data.createTime
                },
                {
                  key: '简报周期',
                  value: `${res.data.startTime}-${res.data.endTime}`
                }
              ]
            } else if (res.code === 404) {
              Toast.clear()
              Toast.fail({
                duration: 2000,
                forbidClick: true,
                message: '网络异常，请检查网络环境'
              })
            } else {
              Toast.clear()
              Toast.fail({
                duration: 2000,
                forbidClick: true,
                message: '系统异常，请联系管理员'
              })
            }
          })
          .catch((reason) => {
            Toast.clear()
            Toast.fail({
              duration: 2000,
              forbidClick: true,
              message: '遇到了未知问题，请联系管理员'
            })
          })
      },
      showRejectCommentCancel() {
        this.showRejectComment = false
      },
      approve(flag) {
        this.showAgreeComment = true
        this.isFlag = flag
      },
      confirmWeekPaper() {
        const submitObj = {
          content: this.getData.content,
          contentTree: this.getData.contentTree,
          deptName: this.getData.deptName,
          id: this.getData.id,
          remark: this.getData.remark,
          type: this.getData.type,
          userNikeName: this.getData.userNikeName,
          weekMessageBatch: this.getData.weekMessageBatch,
          weekMessageId: this.getData.weekMessageId,
          processUser: this.getData.processUser,
          taskId: this.getData.processTask.id,
          stepStatus: this.getData.processTask.name,
          processStatus: this.isFlag,
          status: this.isFlag == 'false' ? '0' : '1',
          editUser: JSON.parse(sessionStorage.getItem('userDetail')).nickName,
          bizId: this.getData.processTask.businessKey,
          comment: this.comment,
          userName: this.getData.userName,
          createTime: this.getData.createTime
        }
        Toast.loading({
          message: '请稍等...',
          forbidClick: true,
          loadingType: 'spinner',
          duration: 0
        })
        this.approveMethods(submitObj).then((res) => {
          if (res.code === 200) {
            Toast.clear()
            Toast.success({
              duration: 2000,
              forbidClick: true,
              message: res.msg + '，即将返回'
            })
            setTimeout(() => {
              this.$router.replace('/myIndex')
            }, 1000)
          } else {
            Toast.clear()
            Toast.fail({
              duration: 2000,
              forbidClick: true,
              message: res.msg
            })
          }
        })
      },
      approveMethods(params) {
        return network.post('/sh/weekMessage/comple', params)
      },
      editText(item) {
        this.showEditText = true
        this.contentText = item.context
      },
      editTextConfirm() {
        this.getData.contentTree[0].context = this.contentText
        this.getData.content = JSON.stringify(this.getData.contentTree)
      }
    }
  }
</script>

<style lang="less" scoped>
  .pageContent {
    display: flex;
    flex-direction: column;
    height: 100vh;
    padding: 8px;
    overflow: hidden;
    background-color: rgb(242, 243, 250);

    .record_detail {
      height: 100vh;
      width: 100%;
      overflow: auto;
      box-sizing: border-box;
      margin-bottom: 8px;

      .info_card {
        padding: 16px;
        background: white;
        border-radius: 5px;
        box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        .contextInfo {
          margin-left: 8px;
          .title {
            font-size: 16px;
            font-family: '仿宋_GB2312';
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .text {
            color: #b3b3b3;
            font-size: 14px;
            font-family: '仿宋_GB2312';
            padding: 10px;
          }
        }
        .case_tittle {
          text-align: left;
          font-size: 18px;
          color: #457cbc;
          font-weight: bold;
          margin-bottom: 16px;
        }

        .case_info_result {
          margin: 8px 0px;
          padding: 8px;
          background: rgb(255, 246, 226);
          color: rgb(165, 91, 42);
          font-size: 14px;
          line-height: 21px;
          text-align: left;
        }

        .line {
          margin-top: 16px;
          margin-bottom: 16px;
          width: 100%;
          height: 1px;
          background-image: linear-gradient(to right, #b3b3b3 0%, #457cbc 50%, transparent 50%);
          background-size: 16px 1px;
          background-repeat: repeat-x;
        }

        .red {
          color: #f56c6c;
        }

        .orange {
          color: #e6a23c;
        }

        .green {
          color: #67c23a;
        }

        .gray {
          color: #909389;
        }

        .red_state {
          font-size: 14px;
          height: auto;
          width: auto;
          float: right;
          display: inline;
          color: #f56c6c;
        }

        .orange_state {
          font-size: 14px;
          height: auto;
          width: auto;
          float: right;
          display: inline;
          color: #e6a23c;
        }

        .green_state {
          font-size: 14px;
          height: auto;
          width: auto;
          float: right;
          display: inline;
          color: #67c23a;
        }

        .gray_state {
          font-size: 14px;
          height: auto;
          width: auto;
          float: right;
          display: inline;
          color: #909389;
        }

        .blue_state {
          font-size: 14px;
          height: auto;
          width: auto;
          float: right;
          display: inline;
          color: #3170b0;
        }
      }
    }

    .vanbtn {
      // z-index: 99;
      // position: static;
      margin-bottom: 24px;
      display: flex;
      height: auto;

      .agree {
        margin: 1px;
        background: #67c23a;
        color: white;
        box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      }

      .reject {
        margin: 1px;
        color: red;
        box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      }

      .repatch {
        margin: 1px;
        background: rgb(255, 204, 0);
        color: white;
        box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      }
    }
  }

  /deep/.van-image {
    background-color: aliceblue !important;
  }

  /deep/.van-image-preview__image {
    background-color: aliceblue !important;
  }
</style>
