<template>
  <div class="detailPage">
    <div class="addCard">
      <div class="title">出门物品</div>
      <div class="content">
        <!-- 表单数据展示 -->
        <div class="itemCard">
          <div v-for="(data, index) in formData" :key="index" class="item">
            <div class="label">{{ data.key }}</div>
            <div>{{ data.value }}</div>
          </div>
        </div>
        <!-- 表单内容本身 -->
        <div class="formCard">
          <FormView
            id="formItem"
            :form-list="formList"
            :form-construction="false"
            @onConfirm="onConfirm"
          />
        </div>
      </div>
    </div>
    <div class="step">
      <div class="title">流程进度</div>
      <van-steps direction="vertical" :active="stepColor">
        <template v-for="(step, index) in workTaskDTOS">
          <van-step :key="`step${index}`" class="gray">
            <h3>{{ step.activityName }}</h3>
            <p v-if="index == 0">任务人：{{ step.modifierName }}</p>
            <p v-else-if="index != 0 && step.modifierName">
              任务人：{{ step.modifierName }}
            </p>
            <p v-else-if="index != 0 && step.userNames">
              任务人：{{ step.userNames.join(',') }}
            </p>
            <p v-if="step.comment">意见：{{ step.comment }}</p>
            <p v-if="step.remark">理由：{{ step.remark }}</p>
            <p>完成时间：{{ step.modifyTime }}</p>
          </van-step>
        </template>
      </van-steps>
    </div>
    <div class="btnGroup" v-show="btnShow">
      <Button type="default" round @click="appRejClick(false)">驳回</Button>
      <Button type="info" round @click="appRejClick(true)">同意</Button>
    </div>
  </div>
</template>

<script>
import { Form, Field, Button, Popup, Notify } from 'vant'
import FormView from '../component/Form.vue'
import AddItem from '../component/AddItem.vue'
import { detail, nextTask } from '../../../api/shared.js'
import { setFormValue } from '../../../utils/formMethod.js'
import {
  shiftRoom,
  officeRoom,
  mediaForm,
  keyAllocation,
  itemExitForm,
  promoItem,
} from '@/views/sharedPlatform/form/detailPage.js'

export default {
  components: { Form, Field, Button, FormView, Popup, AddItem },
  data() {
    return {
      formDataMap: {
        shiftRoom,
        keyAllocation,
        mediaForm,
        itemExitForm,
        promoItem,
        officeRoom,
      },
      stepColor: 0,
      btnShow: false,
      workTaskDTOS: [],
      tableData: [
        {
          name: '1',
          size: '2',
        },
        {
          name: '1',
          size: '2',
        },
      ],
      formData: [],
      formList: [],
    }
  },
  methods: {
    async appRejClick(param) {
      const { cid, id } = this.$route.query
      const comment = param ? '' : '驳回'
      const data = {
        cid,
        comment,
        taskMap: {
          approve: param,
        }, // 同意true，驳回false
      }
      // 如果 id 是 officeroom，点击同意且处于节点4办公室跳转到 approveCommit
      const officeParam =
        /^officeRoom/.test(id) && param && this.stepColor === 1
      if (officeParam) {
        // this.$router.replace('/approveCommit') // 跳转到新的页面
        this.$router.replace({
          path: '/approveCommit',
          query: {
            cid,
            id,
            usageTime: this.getData.values['usageTime'],
          },
        })
        return // 阻止继续执行后续代码
      }
      const res = await nextTask(data)
      const msg = res.code === 200 ? '提交成功' : '提交失败'
      Notify({ type: 'success', message: msg, duration: 2000 })
      if (res.code === 200) {
        if (id !== 'officeroom') {
          this.$router.replace('/searchPage')
        }
      }
    },
    // 获取详情数据
    async getDataDetail() {
      const { cid, type } = this.$route.query
      this.btnShow = type === 'todo'
      const res = await detail(cid)
      if (res.code === 200) {
        this.getData = res.data
        this.processTask = res.data.processTask
        this.workTaskDTOS = res.data.workTaskDTOS
        this.stepColor = this.getStepColorIndex()
        this.formData = this.formatBasicInfoData(res.data.shDocument)
        this.setFormValue(this.formList, res.data.values)
        if (res.data.shApplications.length) {
          this.fileList = res.data.shApplications
          this.preview(res.data.shApplications, 'url')
        }
      }
    },
    // 获取步骤颜色索引
    getStepColorIndex() {
      return this.workTaskDTOS.findIndex((item) => item.status === 'OPEN') - 1
    },
    // 格式化基本信息数据
    formatBasicInfoData(document) {
      return [
        {
          key: '当前节点',
          value: this.workTaskDTOS[this.workTaskDTOS.length - 1].activityName,
        },
        { key: '申请人', value: document.creatorName },
        { key: '工号', value: document.creatorCode },
        { key: '办件编号', value: document.number },
        { key: '申请时间', value: document.createTime },
      ]
    },

    onConfirm() {},
    setFormValue(form, data) {
      form.forEach((item) => {
        if (item.label) {
          item.config.value = data[item.field]
        }
      })
    },
    getFormDataByTypeCode(typeCode) {
      return this.formDataMap[typeCode] || []
    },
  },
  created() {
    const { id } = this.$route.query
    const typeCode = id.match(/[a-zA-Z]+/)[0]
    this.formList = this.getFormDataByTypeCode(typeCode)
  },

  mounted() {
    this.getDataDetail()
  },
}
</script>

<style lang="less" scoped>
.detailPage {
  width: 100%;
  height: 100%;
  overflow: scroll;
  background-color: rgb(242, 243, 250);

  .addCard {
    width: 100%;
    background-color: white;
    display: flex;
    flex-direction: column;
    padding: 0 16px;
    box-sizing: border-box;

    .content {
      font-size: 14px;
      // margin: 16px 0;
      margin-bottom: 16px;
      .itemCard {
        margin-top: 16px;
        padding: 0 14px;
        background: #f7f8fa;
        border-radius: 8px;
        .item {
          padding: 8px 0;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          .label {
            color: #999999;
          }
        }
      }
      .formCard {
        margin-top: 16px;
        padding-right: 14px;
        // border: 1px solid #e5e5e5;
        border-radius: 8px;
        box-shadow: 0 0 3px #e2e2e2;
        background: #fff;

        #form {
          background: #f7f8fa;
        }
      }
    }

    .tableItem {
      display: flex;
      flex-direction: column;
      border-bottom: 1px solid #e5e5e5;
    }
  }
  .step {
    margin-top: 12px;
    padding: 0 16px;
    background-color: white;
  }
  .title {
    height: 36px;
    padding-top: 12px;
    font-size: 16px;
    font-weight: 600;
    box-sizing: border-box;
  }
  .btnGroup {
    width: 100%;
    display: flex;
    justify-content: center;
    button {
      width: 45%;
      margin: 10px auto;
    }
  }
}
</style>
