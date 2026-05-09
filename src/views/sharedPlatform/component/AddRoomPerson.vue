<template>
  <div class="addCard">
    <div class="title">入住人员</div>
    <div class="content">
      <div
        v-for="(item, index) in data"
        :key="index"
        class="item"
        @click="edit(item, index)"
      >
        <div>
          <span>入住人员：{{ item.roomMember }}</span>
        </div>
        <div>
          <span>入住时间：{{ item.duration }}</span>
        </div>
      </div>
    </div>
    <div class="add">
      <Button icon="plus" type="default" block @click="addItem">增加</Button>
    </div>
    <Popup
      v-model="popShow.show"
      class="popup"
      position="bottom"
      :style="{ height: popShow.height ? popShow.height : '40%' }"
    >
      <FormView
        :form-list="formList"
        :form-construction="true"
        @onConfirm="onConfirm"
      />
      <Button type="info" round @click="confirm"> 确定 </Button>
    </Popup>
  </div>
</template>

<script>
import { Form, Field, Button, Popup } from 'vant'
import FormView from '../component/Form.vue'
import {
  getFormValue,
  resetFormValue,
  setFormValue,
} from '../../../utils/formMethod.js'

export default {
  components: { Form, Field, Button, FormView, Popup },
  data() {
    return {
      type: 'add',
      editIndex: 0,
      popShow: {
        show: false,
        position: 'bottom',
        height: '50%',
      },
      data: [],
      formList: [
        {
          field: 'roomMember',
          label: '入住人员',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
            popShow: {
              show: false,
              type: 'UserSearcher',
              position: 'bottom',
              showToolbar: true,
            },
          },
        },
        {
          field: 'duration',
          label: '入住时间',
          config: {
            show: true,
            placeholder: '点击选择时间',
            readonly: true,
            value: '',
            popShow: {
              show: false,
              height: '60%',
              type: 'Calendar',
              position: 'bottom',
              showToolbar: true,
              dateType: 'range',
              maxDate: new Date(2030, 12, 31),
            },
          },
        },
      ],
    }
  },
  methods: {
    onConfirm(val, item) {
      item.config.value = ''
      item.config.popShow.show = false
      if (item.config.popShow.type === 'Calendar') {
        const [start, end] = val
        item.config.value = `${this.formatDate(start)} - ${this.formatDate(
          end
        )}`
      } else if (item.config.popShow.type === 'UserSearcher') {
        item.config.value = `${val[0].nickName}${val[0].userName}`
      }
    },
    formatDate(date) {
      return `${date.getMonth() + 1}/${date.getDate()}`
    },
    getItemData() {
      const itemData = this.data
      this.$emit('getItemData', itemData)
    },

    setFormValue(form, data) {
      form.forEach((item) => {
        if (item.field) {
          item.config.value = data[item.field]
        }
      })
    },
    edit(param, index) {
      this.popShow.show = true
      setFormValue(this.formList, param)
      this.editIndex = index
      this.type = 'edit'
    },
    confirm() {
      console.log(this.data, this.type, this.editIndex)
      const formInformation = getFormValue(this.formList)
      if (this.type === 'add') {
        this.data.push(formInformation)
      } else if (this.type === 'edit') {
        this.data[this.editIndex] = formInformation
      }
      this.popShow.show = false
      this.getItemData()
    },
    addItem() {
      this.type = 'add'
      resetFormValue(this.formList)
      this.popShow.show = true
    },
    // 打开弹窗通用
    // openForm(item = null) {
    //   if (item) {
    //     setFormValue(this.formList, item)
    //   } else {
    //     resetFormValue(this.formList)
    //   this.popShow.show = true
    // },
  },

  mounted() {},
}
</script>

<style lang="less" scoped>
.addCard {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: white;
  padding: 0 16px;
  box-sizing: border-box;

  .title {
    height: 36px;
    padding-top: 12px;
    font-size: 16px;
    font-weight: 600;
    box-sizing: border-box;
  }
  .content {
    font-size: 12px;
    margin: 16px 0;
    // margin-top: 10px;
    .item {
      // margin: 16px;
      padding: 16px;
      background: #f7f8fa;
      border-bottom: 1px solid #e5e5e5;
      div {
        line-height: 22px;
      }
    }
  }
  .add {
  }
}
</style>
