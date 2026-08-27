<template>
  <div class="checkout-page">
    <div v-if="loading" class="loading-wrap"><van-loading color="#1989fa">核对商品中</van-loading></div>
    <template v-else>
      <section class="checkout-card goods-card">
        <h2>兑换商品</h2>
        <article v-for="item in items" :key="item.goodsId" class="goods-item">
          <van-image class="goods-cover" fit="cover" :src="item.coverUrl"><template #error><van-icon name="photo-o" /></template></van-image>
          <div class="goods-copy">
            <strong>{{ item.goodsName }}</strong>
            <span>{{ item.goodsType === 'virtual' ? '虚拟权益' : '实物商品' }} · 库存 {{ item.stockAvailable }}</span>
            <div><b>{{ item.pointsPrice }} 积分</b><span>× {{ item.quantity }}</span></div>
          </div>
        </article>
      </section>

      <section v-if="hasPhysicalGoods" class="checkout-card receiver-card">
        <h2>收货信息</h2>
        <van-field v-model.trim="form.receiverName" required label="收件人" maxlength="50" placeholder="请输入收件人姓名" />
        <van-field v-model.trim="form.receiverMobile" required label="收件电话" type="tel" maxlength="30" placeholder="请输入联系电话" />
        <van-field v-model.trim="form.receiverAddress" required label="收件地址" type="textarea" rows="2" maxlength="300" autosize placeholder="请输入详细收件地址" />
      </section>

      <section class="checkout-card remark-card">
        <h2>订单备注</h2>
        <van-field v-model="form.remark" type="textarea" rows="3" maxlength="500" show-word-limit placeholder="可填写兑换说明（选填）" />
      </section>

      <section v-if="submitResults.length" class="checkout-card result-card">
        <h2>提交结果</h2>
        <div v-for="result in submitResults" :key="result.goodsId" :class="['result-row', { failed: !result.success }]">
          <span>{{ result.goodsName }}</span><strong>{{ result.success ? '兑换成功' : result.message }}</strong>
        </div>
      </section>

      <div class="checkout-bottom">
        <div><span>合计</span><strong>{{ totalPoints }} 积分</strong><small>共 {{ totalQuantity }} 件商品</small></div>
        <van-button round type="info" :loading="submitting" :disabled="items.length === 0" @click="submitOrders">确认兑换</van-button>
      </div>
    </template>
  </div>
</template>

<script>
import { createExchangeOrder, getGoodsDetail } from '@/api/pointsMall'
import { getCart, getReceiver, removeCartItems, saveReceiver } from '@/utils/pointsMallCart'

export default {
  name: 'PointsMallCheckout',
  data() {
    return {
      loading: false,
      submitting: false,
      items: [],
      submitResults: [],
      form: { ...getReceiver(), remark: '' }
    }
  },
  computed: {
    hasPhysicalGoods() { return this.items.some((item) => item.goodsType === 'physical') },
    totalPoints() { return this.items.reduce((total, item) => total + Number(item.pointsPrice || 0) * Number(item.quantity || 0), 0) },
    totalQuantity() { return this.items.reduce((total, item) => total + Number(item.quantity || 0), 0) }
  },
  created() { this.loadItems() },
  methods: {
    async loadItems() {
      this.loading = true
      try {
        const directGoodsId = this.$route.query.goodsId
        const directQuantity = Math.max(1, Number(this.$route.query.quantity) || 1)
        const selectedIds = String(this.$route.query.goodsIds || '').split(',').filter(Boolean)
        const cart = getCart()
        const sources = directGoodsId
          ? [{ goodsId: directGoodsId, quantity: directQuantity }]
          : cart.filter((item) => selectedIds.includes(String(item.goodsId)))
        const details = await Promise.all(sources.map(async (source) => {
          const res = await getGoodsDetail(source.goodsId)
          if (!res || res.code !== 200 || !res.data) throw new Error((res && res.msg) || '商品信息加载失败')
          const goods = res.data
          const quantity = Math.max(1, Number(source.quantity) || 1)
          if (String(goods.status) !== '1') throw new Error(`“${goods.goodsName}”当前未上架`)
          if (quantity > Number(goods.stockAvailable || 0)) throw new Error(`“${goods.goodsName}”库存不足`)
          return { ...goods, quantity }
        }))
        this.items = details
      } catch (error) {
        this.items = []
        this.$toast.fail(error.message || '商品核对失败')
      } finally { this.loading = false }
    },
    validateForm() {
      if (!this.hasPhysicalGoods) return true
      if (!this.form.receiverName) return this.$toast('请填写收件人') && false
      if (!this.form.receiverMobile) return this.$toast('请填写收件电话') && false
      if (!this.form.receiverAddress) return this.$toast('请填写收件地址') && false
      return true
    },
    async submitOrders() {
      if (!this.validateForm() || this.submitting) return
      try {
        await this.$dialog.confirm({ title: '确认兑换', message: `本次将使用 ${this.totalPoints} 积分兑换 ${this.totalQuantity} 件商品，是否继续？` })
      } catch (error) { return }
      this.submitting = true
      this.submitResults = []
      const succeededIds = []
      if (this.hasPhysicalGoods) saveReceiver(this.form)
      for (const item of this.items) {
        const payload = {
          goodsId: item.goodsId,
          quantity: Number(item.quantity),
          receiverName: item.goodsType === 'physical' ? this.form.receiverName : undefined,
          receiverMobile: item.goodsType === 'physical' ? this.form.receiverMobile : undefined,
          receiverAddress: item.goodsType === 'physical' ? this.form.receiverAddress : undefined,
          remark: this.form.remark || ''
        }
        try {
          const res = await createExchangeOrder(payload)
          if (!res || res.code !== 200) throw new Error((res && res.msg) || '兑换失败')
          this.submitResults.push({ goodsId: item.goodsId, goodsName: item.goodsName, success: true })
          succeededIds.push(item.goodsId)
        } catch (error) {
          this.submitResults.push({ goodsId: item.goodsId, goodsName: item.goodsName, success: false, message: error.message || '兑换失败' })
        }
      }
      if (succeededIds.length) removeCartItems(succeededIds)
      this.submitting = false
      if (succeededIds.length === this.items.length) {
        this.$toast.success('兑换订单提交成功')
        this.$router.replace({ path: '/pointsMall/orders' })
      } else if (succeededIds.length) {
        this.$toast('部分商品兑换成功，请查看提交结果')
        this.items = this.items.filter((item) => !succeededIds.includes(item.goodsId))
      }
    }
  }
}
</script>

<style scoped lang="less">
.checkout-page { min-height: 100vh; padding-bottom: calc(82px + env(safe-area-inset-bottom)); box-sizing: border-box; background: #f5f7fa; }
.loading-wrap { padding-top: 120px; text-align: center; }
.checkout-card { margin: 12px 14px 0; padding: 15px; border-radius: 14px; background: #fff; box-shadow: 0 4px 14px rgba(31, 45, 61, 0.05); }
.checkout-card h2 { margin: 0 0 13px; color: #293744; font-size: 16px; }
.goods-item { padding: 10px 0; display: flex; border-bottom: 1px solid #f0f2f4; }
.goods-item:last-child { border-bottom: 0; }
.goods-cover { width: 70px; height: 70px; flex: 0 0 70px; overflow: hidden; border-radius: 9px; background: #f2f4f6; }
.goods-copy { min-width: 0; margin-left: 11px; flex: 1; display: flex; flex-direction: column; }
.goods-copy strong { overflow: hidden; color: #303a45; font-size: 13px; text-overflow: ellipsis; white-space: nowrap; }
.goods-copy > span { margin-top: 6px; color: #9ba3ac; font-size: 10px; }
.goods-copy div { margin-top: auto; display: flex; justify-content: space-between; color: #8d969f; font-size: 11px; }
.goods-copy b { color: #ff943d; }
.receiver-card, .remark-card { padding-bottom: 5px; }
.receiver-card /deep/ .van-cell, .remark-card /deep/ .van-cell { padding-right: 0;}
.result-row { padding: 9px 0; display: flex; justify-content: space-between; color: #53606d; font-size: 12px; }
.result-row strong { color: #25a66a; }
.result-row.failed strong { max-width: 55%; color: #ee5d5d; text-align: right; }
.checkout-bottom { min-height: 66px; padding: 8px 14px calc(8px + env(safe-area-inset-bottom)); position: fixed; right: 0; bottom: 0; left: 0; z-index: 3; display: flex; align-items: center; border-top: 1px solid #edf0f3; background: #fff; }
.checkout-bottom div { min-width: 0; margin-right: auto; display: flex; flex-direction: column; }
.checkout-bottom span, .checkout-bottom small { color: #fff; font-size: 15px; }
.checkout-bottom strong { margin: 2px 0; color: #ff8a32; font-size: 17px; }
.checkout-bottom /deep/ .van-button { min-width: 108px; color: #fff; font-weight: 600; text-shadow: 0 1px 2px rgba(0, 70, 170, 0.18)}
.checkout-bottom /deep/ .van-button--disabled { color: rgba(255, 255, 255, 0.88); background: #8fc1fb; opacity: 1; }
</style>
