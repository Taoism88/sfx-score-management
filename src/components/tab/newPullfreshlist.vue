<template>
  <div class="newPuulfreshlist">
    <van-skeleton title avatar :row="4" :loading="skeletonLoading">
      <!-- <pre>{{list}}</pre> -->
      <van-pull-refresh
        v-model="refreshing"
        @refresh="onRefresh"
        v-if="list.length > 0"
        success-text="刷新成功"
      >
        <van-list
          v-model="loading"
          :finished="finished"
          finished-text="没有更多了"
          :immediate-check="false"
          :offset="150"
          @load="onLoad"
        >
          <div
            class="info_card"
            :id="'problem-item' + item.id"
            v-for="(item, index) in list"
            :key="item.id + '-' + index"
          >
            <!-- 代办卡片 -->
            <div
              v-if="type === 'record' || type === 'todo'"
              class="problem_desc"
              @click="goPage(item, $event, 'problem-item' + item.id)"
            >
              2222222
              <div class="case_tittle_state">
                <div class="case_tittle">{{ item.shDocument.name }}</div>
              </div>
              <div
                class="case_info_step"
                v-if="item.shDocument.state == '已结束'"
              >
                当前节点: 已结束
              </div>
              <div
                class="case_info_step"
                v-else-if="
                  item.shDocument.state != '已结束' && item.processTask.name
                "
              >
                当前节点: {{ item.processTask?.name }}
              </div>
              <div class="case_info">
                申请人：{{ item.shDocument.creatorName }}
              </div>
              <div class="case_info">
                办件编号：{{ item.shDocument.number }}
              </div>
              <div class="case_info">
                提交时间：{{ item.shDocument.createTime }}
              </div>
            </div>
          </div>
        </van-list>
      </van-pull-refresh>
      <van-empty v-else description="暂无符合条件的记录">
        <template #image>
          <img
            alt=""
            :src="require('@/assets/images/empty-image-default.png')"
          />
        </template>
      </van-empty>
    </van-skeleton>
  </div>
</template>

<script>
import { formatDate, formatMonthDay, genUuid } from '@/utils'
import network from '../../utils/network'
import routeTo from '../../utils/routeTo'
import { Toast } from 'vant'

export default {
  name: 'newPullRefreshList',
  props: {
    name: {
      type: String,
      require: true,
    },
    fixedButton: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      type: '',
      status: '',
      isGetData: false,
      refreshing: false,
      loading: false,
      finished: false,
      skeletonLoading: true,
      list: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
      creatorCode: '',
    }
  },

  computed: {
    badge() {
      return this.list.length
    },
  },
  activated() {
    this.getData(true)
  },
  deactivated() {
    this.skeletonLoading = true
    this.isGetData = false
    this.list = []
    this.queryParams = {
      pageNum: 1,
      pageSize: 10,
    }
  },
  created() {
    //获取数据
    Toast.loading({
      message: '加载中...',
      forbidClick: true,
      loadingType: 'spinner',
      duration: 0,
    })
    const a = JSON.parse(sessionStorage.getItem('userDetail'))
    this.creatorCode = a.userName
    this.getData(true)
  },
  mounted() {},
  unmounted() {},
  methods: {
    genUuid,
    formatDate,
    formatMonthDay,
    historyView() {
      let scrollTop = localStorage.getItem('scrollTop')
      let page = JSON.parse(localStorage.getItem('page'))
      this.fetchData()
        .then((res) => {
          this.total = res.total
          this.list.push(...res.rows)
          //实际判断当前页码大于等于总页码 即可结束加载
          if (this.list.length >= this.total) {
            this.finished = true
          }
          this.queryParams = page
          this.loading = false
          this.isGetData = false
          this.skeletonLoading = false
          if (scrollTop) {
            this.$nextTick(() => {
              let classView = document.getElementById(
                localStorage.getItem('classView')
              )
              if (classView) {
                classView.scrollIntoView({
                  behavior: 'smooth',
                  block: 'center',
                })
                localStorage.removeItem('pageSize')
                localStorage.removeItem('scrollTop')
                localStorage.removeItem('page')
                localStorage.removeItem('classView')
                localStorage.removeItem('type')
              }
            })
          }
        })
        .catch((reason) => {
          Toast.fail({
            duration: 1000,
            forbidClick: true,
            message: reason,
          })
          this.loading = false
          this.isGetData = false
          this.skeletonLoading = false
        })
    },
    onRefresh() {
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
      }
      this.skeletonLoading = true
      this.loading = false
      this.finished = false
      this.onLoad()
    },
    onLoad() {
      if (this.refreshing) {
        this.list = []
        this.refreshing = false
      }
      this.getData()
    },
    getData(isInitialized) {
      if (isInitialized) {
        this.list = []
      }
      if (this.isGetData) {
        return
      }
      this.isGetData = true

      this.fetchData().then((res) => {
        if ([200, 0].includes(res.code)) {
          Toast.clear()
          this.total = res.total
          this.list.push(...res.rows)
          //实际判断当前页码大于等于总页码 即可结束加载
          if (this.list.length >= this.total) {
            this.finished = true
          }
          this.queryParams.pageNum = this.queryParams.pageNum + 1
          this.loading = false
          this.isGetData = false
          this.skeletonLoading = false
        }
      })
    },
    fetchData() {
      this.type = this.name || this.$route.query.type
      //   this.list = [];
      var code = this.creatorCode.toString()
      // var code = '500498'
      if (this.type === 'record') {
        return network.get('/sh/approve/select/apply', {
          ...this.queryParams,
          creatorCode: code,
        })
      }
      if (this.type === 'todo') {
        return network.get(`/sh/approve/select/task`, {
          ...this.queryParams,
          creatorCode: code,
        })
      }
      if (this.type === 'handler') {
        return network.get(`/sh/approve/select/handle`, {
          ...this.queryParams,
          creatorCode: code,
        })
      }
    },
    goPage(item, event, classView) {
      let scrollTop = event.clientY || event.pageY
      localStorage.setItem('scrollTop', scrollTop)
      localStorage.setItem('page', JSON.stringify(this.queryParams))
      localStorage.setItem('pageSize', `${this.list.length}`)
      localStorage.setItem('classView', classView)
      localStorage.setItem('type', this.name)
      let params = {
        _t: Number(new Date()),
      }
      if (item?.processTask) {
        params.taskId = item.processTask.id
      }
      if (this.type == 'record') {
        if (item && item.shDocument.cid) {
          params.cid = item.shDocument.cid
        }
      }
      if (this.type === 'todo') {
        if (item && item.shDocument.cid) {
          params.cid = item.shDocument.cid
        }
        if (item && item.processTask.name) {
          params.stepStatus = item.processTask.name
        }
      }
      if (this.type === 'handler') {
        if (item && item.shWorkTaskDTOS.shDocument.cid) {
          params.cid = item.shWorkTaskDTOS.shDocument.cid
        }
      }
      params.delForm = this.type
      if (params.delForm !== 'handler') {
        if (item.shDocument && item.shDocument.number.includes('WEEKMESSAGE')) {
          params.id = item.shDocument.cid
          this.$router.push({
            path: '/weekPaperDetail',
            query: params,
          })
        } else {
          this.$router.push({
            path: '/ebRecordDetail',
            query: {
              params,
            },
          })
        }
      } else {
        if (
          item.shWorkTaskDTOS.shDocument &&
          item.shWorkTaskDTOS.shDocument.number.includes('WEEKMESSAGE')
        ) {
          params.id = item.shWorkTaskDTOS.shDocument.cid
          this.$router.push({
            path: '/weekPaperDetail',
            query: params,
          })
        } else {
          this.$router.push({
            path: '/ebRecordDetail',
            query: {
              params,
            },
          })
        }
      }
    },
    getStatus(item) {
      if (item.shDocument?.state === 'REJECT') {
        return '已驳回'
      } else if (
        item.shDocument?.state === 'APPROVE' &&
        item.processTask?.name == '已结束'
      ) {
        return '已结束'
      } else if (
        item.shDocument?.state === 'COMPLETE' &&
        item.processTask?.name != '已结束'
      ) {
        return '审批中'
      } else if (
        item.shDocument?.state === 'APPLY' &&
        item.processTask?.name == '已结束'
      ) {
        return '已完成'
      } else {
        return '已提交'
      }
    },
    getClass(item) {
      if (item.shDocument?.state === 'REJECT') {
        return 'red'
      } else if (
        item.shDocument?.state === 'APPROVE' &&
        item.processTask?.name == '已结束'
      ) {
        return 'orange'
      } else if (
        item.shDocument?.state === 'COMPLETE' &&
        item.processTask?.name != '已结束'
      ) {
        return 'yellow'
      } else if (
        item.shDocument?.state === 'APPLY' &&
        item.processTask?.name == '已结束'
      ) {
        return 'green'
      } else {
        return 'blue'
      }
    },
    getTypeName(arr, id) {
      if (!arr) {
        return
      }
      let find = arr.find((item) => item.id == id)
      if (find) {
        return find.name
      }
      return ''
    },
  },
}
</script>

<style lang="less" scoped>
.info_card {
  // display: flex;
  height: auto;
  width: auto;
  margin: 8px;
  padding: 16px;
  background: white;
  border-radius: 5px;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);

  .case_tittle_state {
    display: flex;
    width: auto;
    flex-direction: row;
    justify-content: space-between;

    .case_tittle {
      color: rgb(78, 78, 78);
      text-align: left;
      font-size: 18px;
    }

    .red {
      font-size: 14px;
      text-align: right;
      height: auto;
      width: 50px;
      display: inline;
      color: #f56c6c;
    }

    .orange {
      font-size: 14px;
      text-align: right;
      height: auto;
      width: 50px;
      display: inline;
      color: #e6a23c;
    }

    .green {
      font-size: 14px;
      text-align: right;
      height: auto;
      width: 50px;
      display: inline;
      color: #67c23a;
    }

    .gray {
      font-size: 14px;
      text-align: right;
      height: auto;
      width: 50px;
      display: inline;
      color: #909389;
    }

    .blue {
      font-size: 14px;
      text-align: right;
      height: auto;
      width: 50px;
      display: inline;
      color: #3170b0;
    }

    .yellow {
      font-size: 14px;
      text-align: right;
      height: auto;
      width: 50px;
      display: inline;
      color: #c29f15;
    }
  }

  .case_info_step {
    margin-left: 8px;
    font-size: 16px;
    color: #909389;
    margin-bottom: 8px;
  }

  .case_info {
    margin-left: 8px;
    color: rgb(179, 179, 179);
    font-size: 14px;
    line-height: 21px;
    text-align: left;
  }
}
</style>
