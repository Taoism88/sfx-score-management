<template>
  <div class="pageContent">
    <div class="record_detail">
      <div class="info_card">
        <!-- <div :class="getClass(state)" v-if="state">{{ getStatus(state) }}</div> -->
        <div class="case_tittle">{{ tittle }}</div>
        <!--基础信息卡片-->
        <BasicInfoCard :basic-info-data="basicInfoData"></BasicInfoCard>
        <van-divider dashed :style="{borderColor: '#457CBC'}" v-if="state" />
        <!--业务信息卡片-->
        <BusinessInfoCard :businessInfoData="businessInfoData"></BusinessInfoCard>
        <!-- 附件信息 -->
        <signPromiseText :show-title="false" v-if="showSign"></signPromiseText>
        <!-- 附件信息 -->
        <div v-if="fileList.length > 0">
          <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}">附件预览(点击可放大) </van-divider>
          <div v-for="(item, index) in fileList" :key="index">
            <img :src="item.url" width="100" alt="" height="100" @click="imgShow = true" />
            <van-image-preview v-model="imgShow" :images="[item.url]" />
          </div>
        </div>
        <!-- <div class="case_info_result">参考意见：</div> -->
        <div class="case_info_result" v-if="info.result">参考意见：{{ info.result }}</div>
        <template v-if="workTaskDTOS.length > 0">
          <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}">流程进度 </van-divider>
          <van-steps direction="vertical" :active="step" v-bind:active-color="getStepColor(state)" :active-icon="getIcon(state)">
            <template v-for="(step, index) in workTaskDTOS">
              <van-step :key="`step${index}`" class="gray">
                <h3>{{ step.activityName }}</h3>
                <p v-if="index == 0">任务人：{{ step.modifierName }}</p>
                <p v-else-if="index != 0 && step.modifierName">任务人：{{ step.modifierName }}</p>
                <p v-else-if="index != 0 && step.userNames">任务人：{{ step.userNames.join(',') }}</p>
                <p v-if="step.comment">意见：{{ step.comment }}</p>
                <p v-if="step.remark">理由：{{ step.remark }}</p>
                <p>完成时间：{{ step.modifyTime }}</p>
              </van-step>
            </template>
          </van-steps>
        </template>
        <template v-else>
          <van-divider dashed content-position="left" :style="{color: '#457CBC', borderColor: '#457CBC'}">当前申请暂无流程 </van-divider>
          <van-empty image="network" description="暂无流程" />
        </template>
      </div>
      <van-dialog v-model="showRejectComment" title="驳回原因" @cancel="showRejectCommentCancel" @confirm="reject" showConfirmButton showCancelButton>
        <van-field v-model="rejectComment" placeholder="请输入驳回原因" rows="3" autosize type="textarea" />
      </van-dialog>
      <van-dialog v-model="showAgreeComment" title="备注" @cancel="showAgreeComment = false" @confirm="confirmFixPhoneNumber" showConfirmButton showCancelButton>
        <van-field v-model="agreeComment" rows="3" autosize type="textarea" />
      </van-dialog>
      <van-dialog v-model="showFixPhoneNumberComment" title="分配固话号码" @cancel="showFixPhoneNumberComment = false" @confirm="confirmFixPhoneNumber" showConfirmButton showCancelButton>
        <van-field v-model="fixphoneNumber" placeholder="请输入要分配的固话号码" rows="3" autosize type="textarea" />
      </van-dialog>
    </div>
    <div class="vanbtn" v-show="isShowButton">
      <van-button class="reject" block plain native-type="button" @click="approve(false)">驳回 </van-button>
      <van-button class="agree" block plain native-type="button" @click="approve(true)">同意</van-button>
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
        agreeComment: '',
        fixphoneNumber: '',
        processTask: {},
        basicInfoData: [],
        businessInfoData: [],
        fileList: [],
        fileListShow: false,
        todoStringMap: {},
        showSign: false,
        imgShow: false
      }
    },
    computed: {
      isShowButton() {
        return this.$route.query.params.delForm === 'todo'
      }
    },
    created() {
      this.userId = JSON.parse(sessionStorage.getItem('userDetail')).userId
      this.params = this.$route.query.params
      //获取操作人工号
      const a = JSON.parse(sessionStorage.getItem('lxInfo'))
      this.creatorCode = a.employeeNumber
      if (this.params.delForm === 'record' || this.params.delForm === 'handler') {
        this.getRecordDetail()
      } else if (this.params.delForm === 'todo') {
        this.getTodoDetail()
      }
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
      getIcon(state) {
        if (state === 'REJECT') {
          return 'clear'
        } else if (state === 'COMPLETE') {
          return 'checked'
        } else {
          return 'more'
        }
      },
      getStepColor(state) {
        if (state === 'REJECT') {
          return '#f56c6c'
        } else if (state === 'COMPLETE') {
          return '#67C23A'
        } else {
          return '#e6a23c'
        }
      },
      getRecordDetail() {
        Toast.loading({
          message: '加载中...',
          forbidClick: true,
          loadingType: 'spinner',
          duration: 0
        })
        network
          .get(`/sh/approve/userDetail/${this.params.cid}`)
          .then((res) => {
            if (res.code === 200) {
              Toast.clear()
              this.getData = res.data
              this.state = res.data.shDocument.state ? res.data.shDocument.state : '' //办件总状态
              this.tittle = res.data.shDocument.name
              this.showSign = res.data.shDocument.number.includes('SIGN')
              if (res.data?.shApplications && res.data.shApplications.length > 0) {
                this.fileList = []
                this.fileList = res.data.shApplications
                this.preview(res.data.shApplications, 'url')
              }
              if (res.data?.values && res.data.values.length > 0) {
                this.getData.values.map((item, index) => {
                  this.businessInfoData.push({
                    key: item.shAttributeDefinition.description,
                    value: item.value
                  })
                })
              }
              if (res.data?.workTaskDTOS && res.data.workTaskDTOS.length > 0) {
                this.workTaskDTOS = res.data.workTaskDTOS
                this.step = this.workTaskDTOS.length - 1
                //如果驳回了删掉最后一个过程
                if (this.workTaskDTOS.length > 2 && this.workTaskDTOS[this.workTaskDTOS.length - 2].comment == '驳回') {
                  this.workTaskDTOS.splice(-1, 1)
                  this.step = this.workTaskDTOS.length - 1
                }
                this.basicInfoData = [
                  {
                    key: '当前节点',
                    value: this.workTaskDTOS[this.workTaskDTOS.length - 1].activityName
                  },
                  {
                    key: '申请人',
                    value: this.getData.shDocument.creatorName
                  },
                  {
                    key: '工号',
                    value: this.getData.shDocument.creatorCode
                  },
                  {
                    key: '办件编号',
                    value: this.getData.shDocument.number
                  },
                  {
                    key: '申请时间',
                    value: this.getData.shDocument.createTime
                  }
                ]
              } else {
                this.basicInfoData = [
                  {
                    key: '填写人',
                    value: this.getData.shDocument.creatorName
                  },
                  {
                    key: '工号',
                    value: this.getData.shDocument.creatorCode
                  },
                  {
                    key: '编号',
                    value: this.getData.shDocument.number
                  },
                  {
                    key: '填写时间',
                    value: this.getData.shDocument.createTime
                  }
                ]
              }
            } else {
              Toast.clear()
              Toast.fail({
                duration: 2000,
                forbidClick: true,
                message: '遇到了未知问题，请联系管理员'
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
      getTodoDetail() {
        Toast.loading({
          message: '加载中...',
          forbidClick: true,
          loadingType: 'spinner',
          duration: 0
        })
        const obj = {
          taskId: this.params.taskId,
          cid: this.params.cid
        }
        network
          .get(`/sh/approve/task/detail`, obj)
          .then((res) => {
            if (res.code === 200) {
              Toast.clear()
              this.getData = res.data
              this.processTask = res.data.processTask
              this.tittle = res.data.shDocument.name
              this.state = res.data.shDocument.state ? res.data.shDocument.state : '' //办件总状态
              this.workTaskDTOS = res.data.workTaskDTOS //流程步骤
              this.step = this.workTaskDTOS.length - 1 //当前步数
              if (res.data?.shApplications && res.data.shApplications.length > 0) {
                this.fileList = []
                this.fileList = res.data.shApplications
                this.preview(res.data.shApplications, 'url')
              }
              //提取基本信息
              this.basicInfoData = [
                {
                  key: '当前节点',
                  value: this.workTaskDTOS[this.workTaskDTOS.length - 1].activityName
                },
                {
                  key: '申请人',
                  value: this.getData.shDocument.creatorName
                },
                {
                  key: '工号',
                  value: this.getData.shDocument.creatorCode
                },
                {
                  key: '办件编号',
                  value: this.getData.shDocument.number
                },
                {
                  key: '申请时间',
                  value: this.getData.shDocument.createTime
                }
              ]
              this.getData.values.forEach((item, index) => {
                this.businessInfoData.push({
                  key: item.shAttributeDefinition.description,
                  value: item.value
                })
              })
              //租房的补充信息
              this.info = {
                id: this.getData.shDocument.number,
                createdTime: this.getData.shDocument.createTime,
                status: this.getData.shDocument.state
              }
              for (var i = 0; i < this.getData.values.length; i++) {
                this.getData.values.map((item) => {
                  this.info[item.shAttributeDefinition.keyEn] = item.value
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
              console.log(res.msg)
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
            console.log(reason)
          })
      },
      showRejectCommentCancel() {
        this.showRejectComment = false
      },
      approve(agree) {
        if (agree && this.getData.shDocument.number.includes('GHSQ')) {
          this.showFixPhoneNumberComment = true
        } else if (agree && !this.getData.shDocument.number.includes('GHSQ')) {
          this.applyHouseDTO = {
            cid: this.getData.shDocument.cid,
            userId: this.userId,
            taskId: this.params.taskId,
            creatorCode: this.creatorCode,
            number: this.getData.shDocument.number,
            comment: '同意',
            stepStatus: this.getData.processTask.name
          }
          if (this.getData.shDocument.number.includes('PREVIEW')) {
            this.applyHouseDTO = {
              ...this.applyHouseDTO,
              ...{
                dept: JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments[1].name,
                selfTable: this.getData.shDocument.selfTable,
                approveNumber: this.creatorCode,
                reBack: 0
              }
            }
          }
          if (this.getData.shDocument.number.includes('YDSQ') || this.getData.shDocument.number.includes('ZFSP')) {
            const a = this.businessInfoData.find((item) => item.key == '部门')
            this.applyHouseDTO = {
              ...this.applyHouseDTO,
              ...{
                dept: JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments[1].name,
                stringMap: {
                  dept: a.value
                }
              }
            }
          }
          if (this.getData.shDocument.number.includes('SEAL')) {
            const a = this.getData.values.find((ele) => ele.shAttributeDefinition.keyEn == 'type')
            this.applyHouseDTO = {
              ...this.applyHouseDTO,
              ...{
                stringMap: {
                  type: a.value
                }
              }
            }
          }

          Toast.loading({
            message: '请稍等...',
            forbidClick: true,
            loadingType: 'spinner',
            duration: 0
          })
          this.approveMethods(this.getData.shDocument.number, this.applyHouseDTO).then((res) => {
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
            }
          })
        } else {
          this.showRejectComment = true
        }
      },
      reject() {
        this.applyHouseDTO = {
          cid: this.getData.shDocument.cid,
          userId: this.userId,
          taskId: this.params.taskId,
          creatorCode: this.creatorCode,
          number: this.getData.shDocument.number,
          comment: '驳回',
          remark: this.rejectComment,
          stepStatus: this.getData.processTask.name,
          workNumber: ''
        }
        if (this.getData.shDocument.number.includes('PREVIEW')) {
          this.applyHouseDTO = {
            ...this.applyHouseDTO,
            ...{
              selfTable: this.getData.shDocument.selfTable
            }
          }
          delete this.applyHouseDTO.workNumber
        }
        Toast.loading({
          message: '请稍等...',
          forbidClick: true,
          loadingType: 'spinner',
          duration: 0
        })
        this.rejectMethods(this.applyHouseDTO, this.getData.shDocument.number)
          .then((res) => {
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
            } else if (res.code === 404) {
              Toast.fail({
                duration: 2000,
                forbidClick: true,
                message: '网络异常，请检查网络环境'
              })
            } else {
              console.log(res.msg)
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
            console.log(reason)
          })
      },
      confirmFixPhoneNumber() {
        if (this.fixphoneNumber) {
          this.applyHouseDTO = {
            cid: this.getData.shDocument.cid,
            userId: this.userId,
            taskId: this.params.taskId,
            creatorCode: this.creatorCode,
            number: this.getData.shDocument.number,
            comment: '同意',
            stepStatus: this.getData.processTask.name,
            stringMap: {fixphoneNumber: this.fixphoneNumber}
          }
          Toast.loading({
            message: '请稍等...',
            forbidClick: true,
            loadingType: 'spinner',
            duration: 0
          })
          this.approveMethods(this.getData.shDocument.number, this.applyHouseDTO).then((res) => {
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
            }
          })
        } else {
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: '请输入要分配的固话号码后再试'
          })
        }
      },
      approveMethods(type, params) {
        if (type.includes('YDSQ')) {
          return network.post('/sh/mobile/complete', params)
        }
        if (type.includes('CDZSQ')) {
          return network.post('/system/chargingPile/update', params)
        }
        if (type.includes('GHSQ')) {
          return network.post('/system/phone/update', params)
        }
        if (type.includes('ZFSP')) {
          return network.post('/sh/approve/app/agree', params)
        }
        if (type.includes('SEAL')) {
          return network.post('/sh/seal/complete', params)
        }
        if (type.includes('PREVIEW')) {
          return network.post('/sh/preview/complete', params)
        }
      },
      rejectMethods(params, type) {
        if (type.includes('PREVIEW')) {
          return network.post('/sh/card/reject', params)
        } else {
          return network.post('/sh/approve/app/reject', params)
        }
      },
      preview(buFileInfoList, property) {
        if (buFileInfoList && buFileInfoList.length <= 0) return
        for (let i = 0; i < buFileInfoList.length; i++) {
          let file = buFileInfoList[i]
          this.$set(
            file,
            property,
            `${process.env.VUE_APP_FILE_API}/${file.appExistPath.substring(0, 8)}/${file.appExistPath.substring(8)}`
            // process.env.NODE_ENV === 'production' ? `/shyb_prd_file/${file.appExistPath.substring(0, 8)}/${file.appExistPath.substring(8)}` : `/shyb_file/${file.appExistPath.substring(0, 8)}/${file.appExistPath.substring(8)}`
          )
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
