<template>
  <div class="order-page">
    <van-nav-bar title="我的兑换订单" left-arrow fixed placeholder @click-left="backToMall" />
    <section class="order-search">
      <van-search v-model.trim="query.goodsName" shape="round" placeholder="搜索商品名称" @search="loadOrders" @clear="loadOrders" />
      <van-field v-model.trim="query.orderNo" clearable label="订单编号" placeholder="可输入订单编号查询">
        <template #button><van-button size="small" type="info" @click="loadOrders">查询</van-button></template>
      </van-field>
    </section>
    <van-tabs v-model="activeStatus" sticky :offset-top="46" color="#3478f6" @change="changeStatus">
      <van-tab v-for="item in statusTabs" :key="item.value" :title="item.label" :name="item.value" />
    </van-tabs>
    <div v-if="loading" class="loading-wrap"><van-loading color="#1989fa">加载订单中</van-loading></div>
    <van-empty v-else-if="orders.length === 0" description="暂无兑换订单" />
    <section v-else class="order-list">
      <article v-for="order in orders" :key="order.orderId" class="order-item" @click="toDetail(order.orderId)">
        <div class="order-top"><span>{{ order.orderNo || '--' }}</span><strong :class="`status-${order.orderStatus}`">{{ statusLabel(order.orderStatus) }}</strong></div>
        <div class="order-goods"><div><strong>{{ order.goodsName || '未命名商品' }}</strong><span>商品ID {{ value(order.goodsId) }} · 数量 {{ value(order.quantity) }}</span></div><b>{{ value(order.totalPoints) }} 积分</b></div>
        <div class="order-meta"><span>{{ formatTime(order.exchangeTime || order.createTime) }}</span><div><van-button v-if="String(order.orderStatus) === '0'" size="small" round @click.stop="cancelOrder(order)">取消订单</van-button><van-button v-if="String(order.orderStatus) === '1'" size="small" round type="info" @click.stop="receiveOrder(order)">确认领取</van-button></div></div>
      </article>
    </section>
  </div>
</template>

<script>
import { cancelExchangeOrder, getExchangeOrderList, receiveExchangeOrder } from '@/api/pointsMall'

export default {
  name: 'PointsMallOrderList',
  data() {
    return {
      loading: false,
      activeStatus: String(this.$route.query.orderStatus || ''),
      orders: [],
      query: { orderNo: '', goodsName: '', orderStatus: String(this.$route.query.orderStatus || '') },
      statusTabs: [
        { label: '全部', value: '' }, { label: '待确认', value: '0' }, { label: '待领取', value: '1' },
        { label: '已领取', value: '2' }, { label: '已取消', value: '3' }, { label: '已过期', value: '4' }, { label: '已退回', value: '5' }
      ]
    }
  },
  created() { this.loadOrders() },
  methods: {
    cleanQuery() {
      const params = {}
      Object.keys(this.query).forEach((key) => { if (this.query[key] !== '') params[key] = this.query[key] })
      return params
    },
    async loadOrders() {
      this.loading = true
      try {
        const res = await getExchangeOrderList(this.cleanQuery())
        if (!res || res.code !== 200) throw new Error((res && res.msg) || '订单加载失败')
        this.orders = Array.isArray(res.data) ? res.data : (Array.isArray(res.rows) ? res.rows : [])
      } catch (error) {
        this.orders = []
        this.$toast.fail(error.message || '订单加载失败')
      } finally { this.loading = false }
    },
    changeStatus(status) { this.query.orderStatus = status; this.loadOrders() },
    statusLabel(status) {
      const item = this.statusTabs.find((option) => option.value === String(status))
      return item ? item.label : '未知状态'
    },
    value(value) { return value === null || value === '' || typeof value === 'undefined' ? '--' : value },
    formatTime(value) {
      if (!value) return '--'
      return String(value).replace('T', ' ').replace(/\.\d{3}(?:[+-]\d{2}:\d{2}|Z)?$/, '')
    },
    toDetail(orderId) { this.$router.push(`/pointsMall/orders/${orderId}`) },
    async cancelOrder(order) {
      try { await this.$dialog.confirm({ title: '取消订单', message: '取消后积分和库存将自动退回，是否继续？' }) } catch (error) { return }
      const res = await cancelExchangeOrder(order.orderId)
      if (!res || res.code !== 200) { this.$toast.fail((res && res.msg) || '取消失败'); return }
      this.$toast.success('订单已取消')
      this.loadOrders()
    },
    async receiveOrder(order) {
      try { await this.$dialog.confirm({ title: '确认领取', message: '请确认已经收到商品，确认后订单将完成。' }) } catch (error) { return }
      const res = await receiveExchangeOrder(order.orderId)
      if (!res || res.code !== 200) { this.$toast.fail((res && res.msg) || '确认领取失败'); return }
      this.$toast.success('已确认领取')
      this.loadOrders()
    },
    backToMall() { this.$router.replace({ path: '/pointsMall', query: { tab: 3 } }) }
  }
}
</script>

<style scoped lang="less">
.order-page { min-height: 100vh; background: #f5f7fa; }
.order-search { background: #fff; }
.order-search /deep/ .van-search { padding-bottom: 4px; }
.order-search /deep/ .van-field__label { width: 68px; }
.loading-wrap { padding-top: 80px; text-align: center; }
.order-list { padding: 12px 14px 24px; }
.order-item { margin-bottom: 11px; padding: 14px; border-radius: 14px; background: #fff; box-shadow: 0 4px 14px rgba(31, 45, 61, 0.05); }
.order-top, .order-goods, .order-meta { display: flex; align-items: center; justify-content: space-between; }
.order-top { padding-bottom: 10px; border-bottom: 1px solid #f0f2f4; color: #929ba5; font-size: 10px; }
.order-top strong { font-size: 11px; font-weight: 500; }
.status-0 { color: #f39b36; } .status-1 { color: #3478f6; } .status-2 { color: #24a66a; } .status-3, .status-4, .status-5 { color: #9aa3ac; }
.order-goods { padding: 14px 0; }
.order-goods > div { min-width: 0; display: flex; flex-direction: column; }
.order-goods strong { overflow: hidden; color: #303b47; font-size: 14px; text-overflow: ellipsis; white-space: nowrap; }
.order-goods span { margin-top: 6px; color: #9ba4ad; font-size: 10px; }
.order-goods b { flex: 0 0 auto; color: #ff943d; font-size: 14px; }
.order-meta { color: #a0a8b0; font-size: 9px; }
.order-meta /deep/ .van-button { margin-left: 7px; }
</style>
