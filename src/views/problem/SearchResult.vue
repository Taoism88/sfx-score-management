<template>
  <div >
    <van-skeleton title avatar :row="4" :loading="skeletonLoading">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh"
                        v-show="list.length>0"
                        success-text="刷新成功">
        <van-list
            v-model="loading"
            :finished="finished"
            finished-text="没有更多了"
            :immediate-check="false"
            :offset="150"
            @load="onLoad"
        >
          <div class="problem-item" :id="'problem-item'+item.id" v-for="(item,index) in list"
               :key="item.id+'-'+index">
            <div class="problem_user">
              <div class="left_user" @click="showBlueCard(item)">
                <div class="avtar">
                  <van-image radius="5" width="34" height="34"
                             :src="lxMediaUrl+'?access_token='+accessToken+'&media_id='+item.avatar"
                             v-if="accessToken && item.avatar"></van-image>
                  <van-icon name="contact" size="25" v-else></van-icon>
                </div>
                <div>
                  <div class="info"> {{ item.createUserName }}</div>
                  <div class="unit">{{ item.notifierDept }}</div>
                </div>
              </div>
              <div class="time">
                <span>{{ formatDateTime(item.createTime) }}</span>
              </div>
            </div>
            <div class="problem_desc"  @click="goPage('/problem/detail/'+item.id+'/'+genUuid(),item,$event,'problem-item'+item.id)">

              <div class="desc_item">
                <div class="desc_title">工单编号:</div>
                <div class="desc_val">{{ item.code }}</div>
              </div>
              <div class="desc_item">
                <div class="desc_title">设备类型:</div>
                <div class="desc_val">{{ item.equipmentType }}</div>
              </div>
              <div class="desc_item">
                <div class="desc_title">故障类型:</div>
                <div class="desc_val">{{ item.faultType }}</div>
              </div>
              <div class="desc_item">
                <div class="desc_title">数据编号:</div>
                <div class="desc_val">{{ item.dataNumber }}</div>
              </div>
              <div class="desc_item">
                <div class="desc_title">故障描述:</div>
                <div class="desc_val">
                  <div class="rich_text" v-html="item.faultDesc"></div>
                </div>
              </div>
            </div>
            <div class="list_btn"
                 @click="goPage('/problem/detail/'+item.id+'/'+genUuid(),item,$event,'problem-item'+item.id)">
              <van-cell is-link style="text-align: left">
                <template #title>
                  <span class="custom-title">{{ getStatus(item.ticketStatus) }}</span>
                </template>
              </van-cell>
            </div>
            <div v-if="index!==list.length-1" style="height: 10px;background: rgba(234, 232, 232, 0.5);"></div>

          </div>
        </van-list>
      </van-pull-refresh>
      <van-empty v-show="list.length<=0" description="暂无符合条件的记录">
        <template #image>
          <img alt="" :src="require('@/assets/images/empty-image-default.png')"/>
        </template>
      </van-empty>
    </van-skeleton>

  </div>
</template>

<script>
import {Toast} from "vant";
import {formatDate, formatMonthDay, genUuid, getCurrUser} from "@/utils";
import {searchList} from "@/api/Problem";
import {getAccessToken} from "@/api/LXApi";
import moment from "moment";

export default {
  name: 'SearchResult',
  data() {
    return {
      queryForm: {},
      container: null,
      isGetData: false,
      refreshing: false,
      loading: false,
      finished: false,
      skeletonLoading: true,
      list: [],
      count: 0,
      queryParams: {

        pageNum: 1,
        pageSize: 10
      },
      accessToken: null,
      lxMediaUrl: 'https://comac.e.lanxin.cn/cgi-bin/media/downfromserver'
    }
  },
  created() {
    this.queryForm = this.$route.query
    getAccessToken().then(res => {
      console.log('getAccessToken')
      console.log(res)
      this.accessToken = res.msg
    })
    this.container = this.$refs.app;
    let pageSize = parseInt(localStorage.getItem('pageSize'))
    let page = JSON.parse(localStorage.getItem('page'))
    if (pageSize && page) {
      this.queryParams.pageSize = pageSize
      this.historyView()
    } else {
      console.log('pull list')

      this.getData(true);
    }

  },
  methods: {
    genUuid,
    formatDate,
    formatMonthDay,
    historyView() {
      let scrollTop = localStorage.getItem('scrollTop')
      let page = JSON.parse(localStorage.getItem('page'))

      this.fetchData().then(res => {
        this.total = res.total;
        this.list.push(...res.rows);
        //实际判断当前页码大于等于总页码 即可结束加载
        if (this.list.length >= this.total) {
          this.finished = true;
        }
        this.queryParams = page

        this.loading = false;
        this.isGetData = false
        this.skeletonLoading = false

        if (scrollTop) {
          this.$nextTick(() => {
            let classView = document.getElementById(localStorage.getItem('classView'))
            if(classView){
              console.log('$nextTick scrollTop')
              console.log(classView)
              classView.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              })
              localStorage.removeItem('pageSize')
              localStorage.removeItem('scrollTop')
              localStorage.removeItem('page')
              localStorage.removeItem('classView')
            }
          })
        }
      }).catch(reason => {
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: '未知错误，请退出尝试重新刷新'
        });
        this.loading = false;
        this.isGetData = false
        this.skeletonLoading = false
      })
    },

    onRefresh() {
      this.queryParams = {
        pageNum: 1,
        pageSize: 10
      }
      console.log('refresh')
      this.skeletonLoading = true;
      this.loading = false;
      this.finished = false;
      this.onLoad()
    }
    ,
    onLoad() {
      console.log('load' + (new Date().getTime()))

      if (this.refreshing) {
        this.list = [];
        this.refreshing = false;
      }
      this.getData()
    }
    ,
    getData(isInitialized) {
      if (isInitialized) {
        this.list = []
      }
      if (this.isGetData) {
        return;
      }
      this.isGetData = true;

      this.fetchData().then(res => {
        this.total = res.total;
        this.list.push(...res.rows);
        //实际判断当前页码大于等于总页码 即可结束加载
        if (this.list.length >= this.total) {
          this.finished = true;
        }
        this.queryParams.pageNum = this.queryParams.pageNum + 1

        this.loading = false;
        this.isGetData = false
        this.skeletonLoading = false
      }).catch(reason => {
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: '未知错误，请退出尝试重新刷新'
        });
        this.loading = false;
        this.isGetData = false
        this.skeletonLoading = false
      })

    },
    fetchData() {
      const currUser = getCurrUser()
      return searchList({
        ...this.queryParams,
        ...this.queryForm,
      })
    },
    getStatus(status) {
      if (status == 0) return '待提交'
      if (status == 1) return '待受理'
      if (status == 2) return '已受理'
      if (status == 3) return '待接单'
      if (status == 4) return '已接单'
      if (status == 5) return '待评价'
      if (status == 6) return '已完结'
    },
    formatDateTime(val) {
      return moment(val).format('YYYY-MM-DD HH:mm:ss')
    },
    goPage(path, item, event, classView) {
      let scrollTop = event.clientY || event.pageY
      console.log("scrollTop:" + scrollTop)
      console.log("event:")
      console.log(event)
      localStorage.setItem('scrollTop', scrollTop)
      localStorage.setItem('page', JSON.stringify(this.queryParams))
      localStorage.setItem('pageSize', this.list.length+'')
      localStorage.setItem('classView', classView)
      let params = {
        _t: (+new Date()),
      }
      if (item && item.processTask) {
        params.taskId = item.processTask.id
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

</style>
