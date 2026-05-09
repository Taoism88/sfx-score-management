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
            <van-button type="danger" size="small" v-show="calIsShowButton" @click="editText(item)" style="border-radius: 4px">编辑</van-button>
          </div>
          <span v-html="item.context" class="text"> </span>
        </div>
        <template>
          <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}"> 暂无流程 </van-divider>
          <van-empty image="network" description="暂无流程" />
        </template>
      </div>
    </div>
    <div class="vanbtn">
      <van-button class="reject" block plain native-type="button" @click="cancel">返回</van-button>
    </div>
  </div>
</template>

<script>
  import network from '../../utils/network'
  import {Toast, ImagePreview, Dialog} from 'vant'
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
      signPromiseText,
      [Dialog.Component.name]: Dialog.Component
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
    computed: {},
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
          .get(`/sh/weekMessage/selectTaskDetail?messageChildId=${this.params.id}`)
          .then((res) => {
            if (res.code === 200) {
              Toast.clear()
              this.getData = res.data
              let titleInfo = this.getType(res.data.type)
              if (res.data.type === '3' || res.data.type === '5') {
                this.tittle = res.data.deptName + titleInfo
              } else {
                this.tittle = titleInfo
              }
              this.contentArr = res.data.contentTree
              //提取基本信息
              this.basicInfoData = [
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
              if (!res.data.updateTime) {
                Dialog.alert({
                  title: '温馨提示',
                  message: `第${res.data.weekMessageBatch}期简报（${res.data.startTime}-${res.data.endTime}）已发起，请尽快填写！`,
                  theme: 'round-button'
                }).then(() => {
                  // on close
                })
              }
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
            console.log(reason)
            Toast.clear()
            Toast.fail({
              duration: 2000,
              forbidClick: true,
              message: '遇到了未知问题，请联系管理员'
            })
          })
      },
      editText(item) {
        this.showEditText = true
        this.contentText = item.context
      },
      cancel() {
        this.$router.replace('/myIndex')
      },
      getType(type) {
        switch (type) {
          case '1': {
            return '上级会议文件要求'
          }
          case '2': {
            return '主要活动'
          }
          case '3': {
            return '部门动态'
          }
          case '4': {
            return '签发文件'
          }
          case '5': {
            return '主要信息'
          }
          default: {
            break
          }
        }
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
