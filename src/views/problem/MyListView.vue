<template>
  <div class="backlog_wrapper">
    <div class="backlog_container">
      <van-tabs v-model="activeTab" sticky class="tab_header" @click="changeActiveTab" color="#1FA1FF"
        title-active-color="#1FA1FF">
        <van-tab title="待受理" name="todo">
          <template #title>
            <div class="th_badge">
              <van-badge :content="todoTotal > 0 ? todoTotal : ''" max="99">
                <span>待受理</span>
              </van-badge>
            </div>
          </template>
          <pull-refresh-list name="todo"></pull-refresh-list>
        </van-tab>
        <van-tab title="处理中" name="process">
          <template #title>
            <div class="th_badge">
              <van-badge :content="processTotal > 0 ? processTotal : ''" max="99">
                <span>处理中</span>
              </van-badge>
            </div>
          </template>
          <pull-refresh-list name="process"></pull-refresh-list>
        </van-tab>
        <van-tab title="待评价" name="userComplete">
          <template #title>
            <div class="th_badge">
              <van-badge :content="userCompleteTotal > 0 ? userCompleteTotal : ''" max="99">
                <span>待评价</span>
              </van-badge>
            </div>
          </template>
          <pull-refresh-list name="userComplete"></pull-refresh-list>
        </van-tab>
        <van-tab title="所有报修" name="all">
          <template #title>
            <div class="th_badge">
              <span>所有报修</span>
            </div>
          </template>
          <pull-refresh-list name="all"></pull-refresh-list>
        </van-tab>
      </van-tabs>
    </div>

  </div>
</template>

<script>
import PullRefreshList from "@/components/tab/PullRefreshList";
import { list } from "@/api/Problem";
import { getCurrUser } from "@/utils";

export default {
  name: 'MyListView.vue',
  components: { PullRefreshList },
  data() {
    return {
      activeTab: 'all',
      component: 'all',
      todoTotal: 0,
      processTotal: 0,
      userCompleteTotal: 0,
      endTotal: 0,
    }
  },
  computed: {},
  created() {
    if (this.$route.query.type) {
      this.activeTab = this.$route.query.type
    }
    let type = localStorage.getItem('type')
    if (type) {
      this.activeTab = type

    }
    this.statCount()
  },
  methods: {
    statCount() {
      const currUser = getCurrUser()
      list({
        ...this.queryParams,
        ticketStatus: [1, 3],
        createUser: currUser,
      }).then(res => {
        this.todoTotal = res.total;
      })
      list({
        ...this.queryParams,
        ticketStatus: [2, 4],
        createUser: currUser,
      }).then(res => {
        this.processTotal = res.total;
      })
      list({
        ...this.queryParams,
        ticketStatus: [5],
        createUser: currUser,
      }).then(res => {
        this.userCompleteTotal = res.total;
      })


    },
    changeActiveTab(name, title) {
      console.log(name, title)
      this.component = name
    },
    refreshTab: function () {
      return this.activeTab
    },
    goRoutePage(path) {
      let params = {
        _t: (+new Date()),
      }
      this.$router.push({
        path: path,
        query: params
      })
    },
  }
}
</script>

<style lang="less" scoped>
.backlog_wrapper {
  position: relative;
}

.sticky_overtime {
  position: absolute;

  top: 70%;
  right: 50px;
  width: 116px;
  height: 118px;
  //background: #1989fa;
  //border-radius: 30px;
  font-size: 100px;
  display: flex;
  align-items: center;
  justify-content: center;

}

.sticky_fatigue {
  position: absolute;

  top: 80vh;
  right: 50px;
  width: 116px;
  height: 118px;
  font-size: 100px;
  //background: #1989fa;
  //border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;

}

.th_badge {
  height: 40px;
  width: 70px;
  display: flex;
  align-items: center;
  justify-content: center;

  ::v-deep span {
    font-size: 16px;
  }

}
</style>
