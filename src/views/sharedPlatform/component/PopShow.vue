<comment></comment>
<template>
  <div>
    <Popup
      v-model="popShow.show"
      class="popup"
      position="bottom"
      :style="{ height: popShow.height ? popShow.height : '40%' }"
    >
      <checkForm
        v-if="popShow.type === 'checkForm'"
        :list="popShow.columns"
        :check-value="popShow.columns"
        @confirm="onConfirm"
        @cancel="onCancel"
      />
      <!-- <Area
        v-if="popShow.type === 'Area'"
        :title="popShow.title"
        :area-list="areaList"
        :show-toolbar="popShow.showToolbar ? popShow.showToolbar : false"
        :visible-item-count="popShow.count"
        :readonly="popShow.readonly"
        @confirm="onConfirm"
        @cancel="onCancel"
        @change="onChange"
      /> -->
      <Picker
        v-if="popShow.type === 'Picker'"
        :title="popShow.title"
        :show-toolbar="popShow.showToolbar ? popShow.showToolbar : false"
        :readonly="popShow.readonly"
        :columns="popShow.columns"
        @confirm="onConfirm"
        @cancel="onCancel"
      />
      <DatetimePicker
        v-if="popShow.type === 'DatetimePicker'"
        v-model="currentDate"
        :show-toolbar="popShow.showToolbar ? popShow.showToolbar : false"
        :title="popShow.title"
        :type="popShow.dateType"
        :min-date="popShow.minDate"
        :max-date="popShow.maxDate"
        @confirm="onConfirm"
        @cancel="onCancel"
        @change="onChange"
      />
      <Calendar
        v-if="popShow.type === 'Calendar'"
        :show-toolbar="popShow.showToolbar ? popShow.showToolbar : false"
        :poppable="false"
        :type="popShow.dateType"
        :min-date="popShow.minDate"
        :max-date="popShow.maxDate"
        color="#1989fa"
        row-height="50"
        @confirm="onConfirm"
        @cancel="onCancel"
      />
      <userSearcher
        v-if="popShow.type === 'UserSearcher'"
        style="height: 100%"
        :top-dept="popShow.topDept"
        :multiple="popShow.multiple"
        @onConfirm="onConfirm"
        @onCancel="
          () => {
            this.popShow.show = false
          }
        "
      />
      <!-- <userSearcher
        v-if="popShow.type === 'UserSearcher'"
        style="height: 100%"
        :top-dept="popShow.topDept"
        :multiple="popShow.multiple"
        @onConfirm="
          (e) => {
            this.popShow.show = false
            this.popShow.onConfirm(e)
          }
        "
        @onCancel="
          () => {
            this.popShow.show = false
          }
        "
      /> -->
      <!-- <bluePrintUserSelect
        v-if="popShow.type === 'BluePrintUserSelect'"
        @onConfirm="popShow.onConfirm"
        @onCancel="
          () => {
            this.popShow.show = false
          }
        "
      /> -->
      <component
        :is="popShow.component"
        v-if="popShow.type === 'CustomShop'"
        :data="popShow.data"
        @onConfirm="popShow.onConfirm"
        @onCancel="popShow.onCancel"
        @onChange="popShow.onChange"
      />
    </Popup>
  </div>
</template>
<script>
import {
  Area,
  DatetimePicker,
  Picker,
  Popup,
  CheckboxGroup,
  Checkbox,
  Calendar,
} from 'vant'
// import { areaList } from '@vant/area-data'
import userSearcher from './UserSearch.vue'
// import bluePrintUserSelect from './bluePrintUserSelect.vue'
import checkForm from './Checkbox.vue'

export default {
  data() {
    return {
      currentDate: new Date(),
      // areaList,
    }
  },
  props: {
    popShow: {
      type: Object,
      default: () => {},
    },
  },
  components: {
    Calendar,
    Popup,
    Picker,
    DatetimePicker,
    Area,
    userSearcher,
    // bluePrintUserSelect,
    CheckboxGroup,
    Checkbox,
    checkForm,
  },
  created() {},
  computed: {},
  mounted() {},
  methods: {
    onConfirm(column, index) {
      this.$emit('onConfirm', column, index)
    },
    onCancel(column, index) {
      this.popShow.show = false
      this.$emit('onCancel', column, index)
    },
    onChange(column, index) {
      this.$emit('onChange', column, index)
    },
  },
}
</script>
<style lang="less" scoped>
.popup {
  overflow-y: hidden;
}
</style>
