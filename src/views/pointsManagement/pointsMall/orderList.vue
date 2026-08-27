<template>
  <div class="order-page">
    <section class="order-search">
      <div class="filter-title"><van-icon name="filter-o" />订单筛选</div>
      <div class="filter-row">
        <van-search
          class="goods-search"
          v-model.trim="query.goodsName"
          shape="round"
          placeholder="搜索商品名称"
          @search="loadOrders"
          @clear="loadOrders"
        />
        <van-button class="filter-button" size="small" type="info" round @click="loadOrders">搜索</van-button>
      </div>
      <div class="filter-row">
        <van-field class="order-number-field" v-model.trim="query.orderNo" clearable left-icon="orders-o" placeholder="输入订单编号查询" />
        <van-button class="filter-button" size="small" type="info" round @click="loadOrders">查询</van-button>
      </div>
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
        <div class="order-meta"><span>{{ formatTime(order.exchangeTime || order.createTime) }}</span><div><van-button v-if="String(order.orderStatus) === '0' || (String(order.orderStatus) === '1' && (String(order.goodsType || '').toLowerCase() === 'virtual' || !(order.receiverName || order.receiverMobile || order.receiverAddress)))" size="small" round @click.stop="cancelOrder(order)">取消订单</van-button><van-button v-if="String(order.orderStatus) === '1'" size="small" round type="info" @click.stop="receiveOrder(order)">确认领取</van-button></div></div>
      </article>
    </section>
  </div>
</template>

<script>
import { cancelExchangeOrder, getExchangeOrderList, receiveExchangeOrder } from '@/api/pointsMall'

function canCancelExchange(order = {}) {
  const status = String(order.orderStatus)
  const isVirtual = String(order.goodsType || '').toLowerCase() === 'virtual' ||
      !(order.receiverName || order.receiverMobile || order.receiverAddress)
  return status === '0' || (status === '1' && isVirtual)
}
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
    //isVirtualOrder() {
      //if (String(this.order.goodsType || '').toLowerCase() === 'virtual') return true
      //return !(order.receiverName || order.receiverMobile || order.receiverAddress)
    //},
   // canCancel() {
     // const status = String(this.order.orderStatus)
     // return status === '0' || (status === '1' && this.isVirtualOrder)
    //},
    toDetail(orderId) { this.$router.push(`/pointsMall/orders/${orderId}`) },
    async cancelOrder(order) {
      if (!canCancelExchange(order)) {
        this.$toast('当前订单状态不允许取消')
        return
      }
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
.order-search { margin: 12px 14px 10px; padding: 12px; border: 1px solid #edf1f7; border-radius: 14px; background: #fff; box-shadow: 0 5px 18px rgba(52, 120, 246, 0.07); }
.filter-title { display: flex; align-items: center; margin: 0 4px 8px; color: #303b47; font-size: 14px; font-weight: 600; }
.filter-title /deep/ .van-icon { margin-right: 6px; color: #3478f6; font-size: 16px; }
.filter-row { display: flex; align-items: center; gap: 10px; }
.filter-row + .filter-row { margin-top: 10px; }
.goods-search { flex: 1; min-width: 0; padding: 0; background: transparent; }
.order-search /deep/ .van-search__content { height: 40px; background: #f5f7fa; }
.order-search /deep/ .van-search__field { align-items: center; }
.order-number-field { flex: 1; min-width: 0; height: 40px; padding: 8px 12px; border-radius: 20px; background: #f5f7fa; }
.order-number-field /deep/ .van-field__left-icon { margin-right: 7px; color: #929ba5; }
.filter-button { flex: 0 0 60px; width: 60px; height: 36px; border: 0; background: linear-gradient(135deg, #4092ff, #2377ed); box-shadow: 0 3px 8px rgba(52, 120, 246, 0.2); }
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
