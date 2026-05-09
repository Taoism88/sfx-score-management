<template>
  <div class="myApply">
    <Tabs class="tabs" color="#1A88FB" @click="onClickTab">
      <Tab
        v-for="(tab, num) in tabs"
        :key="num"
        :title="tab.title"
        :name="tab.name"
        class="tab"
      >
        <PullRefresh
          v-model="refreshing"
          class="pullRefresh"
          @refresh="onRefresh(tab.name)"
        >
          <List
            v-model="tab.loading"
            class="list"
            :finished="tab.finished"
            finished-text="没有更多了"
            :offset="10"
            :immediate-check="false"
            @load="onLoad(tab.name)"
          >
            <div class="contentList">
              <div v-for="(data, index) in tab.listData" :key="index">
                <ListCard :data="data" @apply="onClick(data)" />
              </div>
            </div>
          </List>
        </PullRefresh>
      </Tab>
    </Tabs>
  </div>
</template>
<script>
import { Tab, Tabs, PullRefresh, Toast, List } from 'vant'
import network from '../../utils/network.js'
import ListCard from './component/ListCard.vue'
import routeTo from '@/utils/routeTo'
import { myApply, todo, handler, history } from '../../api/shared.js'
// import MyApplyCard from '../../__components/components/MyApplyCard.vue'

export default {
  name: '',
  props: {},
  components: { Tab, Tabs, PullRefresh, List, ListCard },
  data() {
    return {
      tabActive: 'myApply',
      list: 0,
      refreshing: false,
      tabs: [
        {
          title: '我的申请',
          name: 'myApply',
          listData: [],
          finished: false,
          loading: false,
        },
        {
          title: '我的审批',
          name: 'todo',
          listData: [],
          finished: false,
          loading: false,
        },
        {
          title: '历史审批',
          name: 'handler',
          listData: [],
          finished: false,
          loading: false,
        },
      ],
      page: {
        pageNum: 1,
        pageSize: 5,
      },
    }
  },
  computed: {},
  watch: {},
  methods: {
    onClickTab(name, title) {
      this.tabActive = name
      this.onRefresh(name)
    },
    onLoad(status) {
      this.getData(status)
    },
    onRefresh(status) {
      const list = this.tabs.find((item) => item.name === status)
      this.page.pageNum = 1
      this.getData(status)
      this.refreshing = false
      list.finished = false
    },

    onClick(item) {
      this.$router.replace({
        path: '/detailPage',
        query: {
          cid: item.cid,
          id: item.id,
          type: this.tabActive,
        },
      })
    },
    async getData(status) {
      const param = {
        // workNum: '500729',
        workNum: sessionStorage.getItem('currUser'),
        pageNum: this.page.pageNum,
        pageSize: this.page.pageSize,
      }
      const apiMap = {
        todo: todo,
        myApply: myApply,
        handler: history,
      }
      const api = apiMap[status]
      if (!api) return

      const res = await api(param)
      const { code, rows, total } = res
      if (code !== 200) {
        Toast('数据加载失败')
        return
      }
      const classifyItem = this.tabs.find((item) => item.name === status)
      if (this.page.pageNum === 1) {
        classifyItem.listData = []
      }
      rows.forEach((item) => {
        const formatData = {
          applicant: item.creatorName,
          applyTime: item.createTime,
          status: item.state,
          currentProcess: 'currentProcess',
          title: item.applyType,
          classify: '',
          cid: item.cid,
          // materials: item.formData.applyMaterials.materials,
          id: item.number,
        }
        classifyItem.listData.push(formatData)
      })

      classifyItem.loading = false
      if (classifyItem.listData.length === total) {
        classifyItem.finished = true
      } else {
        this.page.pageNum++
      }
    },
  },
  mounted() {
    this.getData('todo')
    this.getData('myApply')
  },
}
</script>

<style lang="less" scoped>
.myApply {
  height: 100%;
  overflow: hidden;
  position: relative;
  display: flex;
  .tabs {
    width: 100%;
    overflow: scroll;
  }
}
/deep/ .van-tabs__content {
  width: 100%;
  height: calc(100% - 54px);
  z-index: 999;
  background-color: #f7f8fa;
}
</style>
