<template>
  <div class="addCard">
    <div class="title">出门物品</div>
    <div class="content">
      <div
        v-for="(item, index) in data"
        :key="index"
        class="item"
        @click="edit(item)"
      >
        <div>
          <span>名称：{{ item.name }}</span>
        </div>
        <div>
          <span>规格：{{ item.size }}</span>
        </div>
        <div>
          <span>数量：{{ item.num }}</span>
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
      <Button type="info" round @click="add"> 确定 </Button>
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
      popShow: {
        show: false,
        position: 'bottom',
        height: '50%',
      },
      data: [
        {
          name: '1',
          size: '2',
          num: '3',
        },
      ],
      formList: [
        {
          field: 'name',
          label: '名称',
          config: {
            show: true,
            placeholder: '请输入',
            required: false,
            value: '',
          },
        },
        {
          field: 'size',
          label: '规格',
          config: {
            show: true,
            placeholder: '请输入',
            required: true,
            value: '',
          },
        },
        {
          field: 'num',
          label: '数量',
          config: {
            show: true,
            placeholder: '请输入',
            required: true,
            value: '',
          },
        },
      ],
    }
  },
  methods: {
    getItemData() {
      // const formInformation = getFormValue(this.formList)
      const itemData = this.data
      this.$emit('getItemData', itemData)
    },
    edit(param) {
      this.popShow.show = true
      setFormValue(this.formList, param)
    },
    add() {
      const formInformation = getFormValue(this.formList)
      this.data.push(formInformation)
      this.popShow.show = false
      this.getItemData()
    },
    addItem() {
      resetFormValue(this.formList)
      this.popShow.show = true
    },
    onConfirm() {},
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
