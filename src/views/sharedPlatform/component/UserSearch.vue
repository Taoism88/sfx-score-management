<comment>
# 组件注释
</comment>
<template>
  <div class="userSelector">
    <div class="topTools">
      <NavBar
        right-text="完成"
        left-text="取消"
        @click-right="onConfirm"
        @click-left="
          () => {
            this.results = [].concat([])
            this.$emit('onCancel')
          }
        "
      />
      <search
        v-model="searchFilter"
        placeholder="输入工号查询"
        @search="onSearch"
      />
    </div>
    <div v-if="users.length > 0 && searchFilter !== ''" class="searchPart">
      <radio-group v-model="radio" class="radio_group">
        <cell-group>
          <cell
            v-for="(user, index) in users"
            :key="index"
            :title="user.nickName + '(' + user.userName + ')'"
            :label="user.path"
            clickable
            icon="user-circle-o"
            @click="onSelect(user)"
          >
            <template #right-icon>
              <radio :name="user.userName" />
            </template>
          </cell>
        </cell-group>
      </radio-group>
    </div>
    <!-- <bluePrintUserSelect
      v-else-if="searchFilter === ''"
      :top-dept="topDept"
      :multiple="multiple"
      @onChange="
        (result) => {
          this.results = [].concat(result)
        }
      "
    /> -->
    <Empty
      v-else-if="searchFilter !== '' && users.length <= 0"
      description="暂无搜索结果"
    />
  </div>
</template>

<script>
import { Cell, CellGroup, Empty, NavBar, Radio, RadioGroup, Search } from 'vant'
import network from '../../../utils/network.js'

// import bluePrintUserSelect from './bluePrintUserSelect.vue'

export default {
  name: 'UserSelector',
  // 注入组件
  components: {
    Search,
    CellGroup,
    Cell,
    RadioGroup,
    Radio,
    Empty,
    NavBar,
    // bluePrintUserSelect,
  },
  props: {
    topDept: {
      type: Object,
      default: () => {},
    },
    multiple: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      searchFilter: '',
      radio: '1',
      selected: {},
      users: [],
      results: [],
    }
  },
  // 监听属性 类似于data概念
  computed: {},
  // 监控data中的数据变化
  watch: {},
  // 方法集合
  methods: {
    onConfirm() {
      const res = [...this.results]
      this.results = [].concat([])
      this.$emit('onConfirm', res)
    },
    onSelect(user) {
      this.results = [].concat(user)
    },
    onSearch(val) {
      const params = {
        userName: /^\d+$/.test(val) ? val : '',
        nickName: !/^\d+$/.test(val) ? val : '',
      }
      network.get('/system/user/list/noAuth', params).then((res) => {
        this.users = [].concat(res.rows)
      })
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  beforeCreate() {}, // 生命周期 - 创建之前
  beforeMount() {}, // 生命周期 - 挂载之前
  beforeUpdate() {}, // 生命周期 - 更新之前
  updated() {}, // 生命周期 - 更新之后
  beforeDestroy() {}, // 生命周期 - 销毁之前
  destroyed() {}, // 生命周期 - 销毁完成
  activated() {}, // 如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang="less" scoped>
//@import url(); 引入公共css类
.userSelector {
  height: 100%;
  display: flex;
  flex-direction: column;
  .searchPart {
    flex: 1;
    overflow-y: scroll;
  }
}
</style>
