<template>
  <div class="order-detail-page">
    <div v-if="loading" class="loading-wrap"><van-loading color="#1989fa">加载订单中</van-loading></div>
    <template v-else-if="order.orderId">
      <section class="status-card"><van-icon :name="statusIcon" /><div><strong>{{ statusLabel(order.orderStatus) }}</strong><span>{{ statusHint }}</span></div></section>
      <section class="detail-card"><h2>商品信息</h2><detail-row label="商品ID" :value="order.goodsId" /><detail-row label="商品名称" :value="order.goodsName" /><detail-row label="兑换数量" :value="order.quantity" /><detail-row label="单件积分" :value="order.pointsAmount" /><detail-row label="总积分" :value="order.totalPoints" /></section>
      <section class="detail-card"><h2>订单信息</h2><detail-row label="订单ID" :value="order.orderId" /><detail-row label="订单编号" :value="order.orderNo" /><detail-row label="用户ID" :value="order.userId" /><detail-row label="积分账户ID" :value="order.accountId" /><detail-row label="扣减流水编号" :value="order.ledgerNo" /></section>
      <section v-if="hasReceiver" class="detail-card"><h2>收货信息</h2><detail-row label="收件人" :value="order.receiverName" /><detail-row label="收件电话" :value="order.receiverMobile" /><detail-row label="收件地址" :value="order.receiverAddress" multiline /></section>
      <section class="detail-card"><h2>时间信息</h2><detail-row label="兑换时间" :value="formatTime(order.exchangeTime)" /><detail-row label="发放/领取时间" :value="formatTime(order.deliverTime)" /><detail-row label="领取过期时间" :value="formatTime(order.expireTime)" /><detail-row label="创建时间" :value="formatTime(order.createTime)" /></section>
      <section class="detail-card"><h2>其他信息</h2><detail-row label="创建人" :value="order.createBy" /><detail-row label="备注" :value="order.remark" multiline /></section>
      <div v-if="canOperate" class="detail-actions"><van-button v-if="String(order.orderStatus) === '0' || (String(order.orderStatus) === '1' && (String(order.goodsType || '').toLowerCase() === 'virtual' || !hasReceiver))" round block @click="cancelOrder">取消订单</van-button><van-button v-if="String(order.orderStatus) === '1'" round block type="info" @click="receiveOrder">确认领取</van-button></div>
    </template>
    <van-empty v-else description="订单不存在或无权查看" />
  </div>
</template>

<script>
import { cancelExchangeOrder, getExchangeOrderDetail, receiveExchangeOrder } from '@/api/pointsMall'

function canCancelExchange(order = {}) {
  const status = String(order.orderStatus)
  const isVirtual = String(order.goodsType || '').toLowerCase() === 'virtual' ||
      !(order.receiverName || order.receiverMobile || order.receiverAddress)
  return status === '0' || (status === '1' && isVirtual)
}
const DetailRow = {
  props: { label: String, value: [String, Number], multiline: Boolean },
  methods: { display(value) { return value === null || value === '' || typeof value === 'undefined' ? '--' : value } },
  render(h) {
    return h('div', { class: ['detail-row', { multiline: this.multiline }] }, [
      h('span', this.label),
      h('strong', String(this.display(this.value)))
    ])
  }
}

export default {
  name: 'PointsMallOrderDetail',
  components: { DetailRow },
  data() { return { loading: false, order: {} } },
  computed: {
    //isVirtualOrder() {
      //if (String(this.order.goodsType || '').toLowerCase() === 'virtual') return true
      //return !this.hasReceiver
    //},
    //canCancel() {
      //const status = String(this.order.orderStatus)
      //return status === '0' || (status === '1' && this.isVirtualOrder)
    //},
    canOperate() { return canCancelExchange(this.order) || String(this.order.orderStatus) === '1' },
    hasReceiver() { return Boolean(this.order.receiverName || this.order.receiverMobile || this.order.receiverAddress) },
    statusIcon() { return ({ '0': 'clock-o', '1': 'logistics', '2': 'checked', '3': 'close', '4': 'warning-o', '5': 'revoke' })[String(this.order.orderStatus)] || 'question-o' },
    statusHint() { return ({ '0': '订单等待管理员确认，可在确认前取消', '1': '商品已兑换，请领取后及时确认', '2': '商品已经领取，订单已完成', '3': '订单已取消，积分和库存已退回', '4': '订单已超过领取有效期', '5': '订单已退回' })[String(this.order.orderStatus)] || '请查看订单信息' }
  },
  created() { this.loadDetail() },
  methods: {
    async loadDetail() {
      this.loading = true
      try {
        const res = await getExchangeOrderDetail(this.$route.params.orderId)
        if (!res || res.code !== 200 || !res.data) throw new Error((res && res.msg) || '订单加载失败')
        this.order = res.data
      } catch (error) { this.order = {}; this.$toast.fail(error.message || '订单加载失败') }
      finally { this.loading = false }
    },
    statusLabel(status) { return ({ '0': '待确认', '1': '已兑换/待领取', '2': '已领取', '3': '已取消', '4': '已过期', '5': '已退回' })[String(status)] || '未知状态' },
    formatTime(value) { return value ? String(value).replace('T', ' ').replace(/\.\d{3}(?:[+-]\d{2}:\d{2}|Z)?$/, '') : '--' },
    async cancelOrder() {
      if (!canCancelExchange(this.order)) {
        this.$toast('当前订单状态不允许取消')
        return
      }
      try { await this.$dialog.confirm({ title: '取消订单', message: '取消后积分和库存将自动退回，是否继续？' }) } catch (error) { return }
      const res = await cancelExchangeOrder(this.order.orderId)
      if (!res || res.code !== 200) { this.$toast.fail((res && res.msg) || '取消失败'); await this.loadDetail(); return }
      this.$toast.success('订单已取消'); await this.loadDetail()
    },
    async receiveOrder() {
      try { await this.$dialog.confirm({ title: '确认领取', message: '请确认已经收到商品，确认后订单将完成。' }) } catch (error) { return }
      const res = await receiveExchangeOrder(this.order.orderId)
      if (!res || res.code !== 200) { this.$toast.fail((res && res.msg) || '确认领取失败'); await this.loadDetail(); return }
      this.$toast.success('已确认领取'); await this.loadDetail()
    }
  }
}
</script>

<style scoped lang="less">
.order-detail-page { min-height: 100vh; padding-bottom: calc(24px + env(safe-area-inset-bottom)); box-sizing: border-box; background: #f5f7fa; }
.loading-wrap { padding-top: 100px; text-align: center; }
.status-card { margin: 12px 14px; padding: 20px 17px; display: flex; align-items: center; border-radius: 14px; color: #fff; background: linear-gradient(135deg, #3478f6, #61adff); box-shadow: 0 8px 20px rgba(52, 120, 246, 0.18); }
.status-card /deep/ .van-icon { margin-right: 13px; font-size: 34px; }
.status-card div { display: flex; flex-direction: column; }
.status-card strong { font-size: 18px; }
.status-card span { margin-top: 5px; color: rgba(255, 255, 255, 0.82); font-size: 10px; }
.detail-card { margin: 11px 14px 0; padding: 15px; border-radius: 14px; background: #fff; box-shadow: 0 4px 14px rgba(31, 45, 61, 0.05); }
.detail-card h2 { margin: 0 0 9px; color: #303b47; font-size: 15px; }
.detail-card /deep/ .detail-row { min-height: 38px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f0f2f4; font-size: 11px; }
.detail-card /deep/ .detail-row:last-child { border-bottom: 0; }
.detail-card /deep/ .detail-row span { flex: 0 0 95px; color: #929ca6; }
.detail-card /deep/ .detail-row strong { color: #3c4854; font-weight: 500; text-align: right; }
.detail-card /deep/ .detail-row.multiline { padding: 9px 0; align-items: flex-start; }
.detail-card /deep/ .detail-row.multiline strong { line-height: 1.6; }
.detail-actions { padding: 16px 14px; display: flex; gap: 10px; }
.detail-actions /deep/ .van-button { flex: 1; }
</style>
