<template>
  <div class="backlog_wrapper">
    <div class="backlog_corecordntainer">
      <van-tabs v-model="activeTab" sticky class="tab_header" @click="changeActiveTab" color="#457CBC" title-active-color="#457CBC">
        <van-tab class="tab" title="待审批" name="todo" :dot="showDot">
          <pull-refresh-list name="todo"></pull-refresh-list>
        </van-tab>
        <van-tab class="tab" title="我的申请" name="record">
          <pull-refresh-list name="record"> </pull-refresh-list>
        </van-tab>
        <van-tab class="tab" title="历史审批" name="handler">
          <pull-refresh-list name="handler"></pull-refresh-list>
        </van-tab>
      </van-tabs>
    </div>
  </div>
</template>

<script>
  import moment from 'moment'
  import PullRefreshList from '@/components/tab/newPullfreshlist'

  export default {
    name: 'MyListView.vue',
    components: {
      PullRefreshList
    },
    data() {
      return {
        isGetData: false,
        activeTab: '',
        loading: false,
        skeletonLoading: true,
        creatorCode: '',
        finished: false,
        list: [],
        showDot: false
      }
    },
    watch: {},
    computed: {},
    created() {
      this.activeTab = sessionStorage.getItem('activeTab') ? sessionStorage.getItem('activeTab') : 'todo'
      this.$store.dispatch('getTodoTotal', sessionStorage.getItem('currUser'))
    },
    methods: {
      changeActiveTab(name) {
        this.activeTab = name
        sessionStorage.setItem('activeTab', name)
      },
      formatDateTime(val) {
        return moment(val).format('YYYY-MM-DD HH:mm:ss')
      }
    }
  }
</script>

<style lang="less" scoped>
  .backlog_wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: rgb(242, 243, 250);
    height: calc(100vh - 65px);
    overflow: auto;
  }
</style>
