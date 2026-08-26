<template>
  <div class="goods-detail-page">
    <div v-if="loading" class="loading-wrap">
      <van-loading type="spinner" color="#1989fa">加载商品中</van-loading>
    </div>
    <template v-else-if="goods.goodsId">
      <div class="cover-wrap">
        <van-image width="100%" height="100%" fit="cover" :src="goods.coverUrl">
          <template #error>
            <div class="cover-placeholder"><van-icon name="photo-o" size="42" /></div>
          </template>
        </van-image>
      </div>
      <section class="goods-main card">
        <div class="type-tag">{{ formatGoodsType(goods.goodsType) }}</div>
        <h1>{{ goods.goodsName }}</h1>
        <div class="price-row">
          <div class="price"><van-icon name="star" /><strong>{{ goods.pointsPrice || 0 }}</strong><span>积分</span></div>
          <span>库存 {{ goods.stockAvailable || 0 }}</span>
        </div>
      </section>
      <section class="card detail-card">
        <h2>兑换说明</h2>
        <div class="detail-row"><span>兑换数量</span><van-stepper v-model="quantity" integer :min="1" :max="Math.max(1, Number(goods.stockAvailable) || 1)" /></div>
        <div class="detail-row"><span>商品类型</span><strong>{{ formatGoodsType(goods.goodsType) }}</strong></div>
        <div class="detail-row"><span>每月限兑</span><strong>{{ formatLimit(goods.monthlyLimit) }}</strong></div>
        <div v-if="goods.goodsType === 'virtual'" class="detail-row"><span>权益有效期</span><strong>{{ goods.virtualValidDays || 0 }} 天</strong></div>
        <div v-else class="detail-row"><span>领取有效期</span><strong>{{ goods.receiveDays || 0 }} 天</strong></div>
      </section>
      <section class="card description-card">
        <h2>商品详情</h2>
        <p>{{ goods.description || '暂无商品说明' }}</p>
      </section>
      <div class="detail-bottom">
        <button type="button" class="home-action" @click="backToMall"><van-icon name="home-o" /><span>主页</span></button>
        <van-button round class="cart-action" :disabled="!canExchange" @click="handleAddCart">加入购物车</van-button>
        <van-button round type="info" class="exchange-action" :disabled="!canExchange" @click="toCheckout">立即兑换</van-button>
      </div>
    </template>
    <van-empty v-else description="商品不存在或已下架" />
  </div>
</template>

<script>
import { getGoodsDetail } from '@/api/pointsMall'
import { addToCart } from '@/utils/pointsMallCart'

export default {
  name: 'PointsMallGoodsDetail',
  data() {
    return { loading: false, goods: {}, quantity: 1 }
  },
  computed: {
    canExchange() { return String(this.goods.status) === '1' && Number(this.goods.stockAvailable) > 0 }
  },
  created() {
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      this.loading = true
      try {
        const res = await getGoodsDetail(this.$route.params.goodsId)
        if (!res || res.code !== 200 || !res.data) {
          throw new Error((res && res.msg) || '商品加载失败')
        }
        this.goods = res.data
      } catch (error) {
        console.error('查询商品详情失败', error)
        this.goods = {}
        this.$toast.fail(error.message || '商品加载失败')
      } finally {
        this.loading = false
      }
    },
    formatGoodsType(type) {
      return type === 'virtual' ? '虚拟权益' : '实物商品'
    },
    formatLimit(limit) {
      return Number(limit) > 0 ? `每月 ${limit} 件` : '不限'
    },
    handleAddCart() {
      if (!this.canExchange) { this.$toast('商品库存不足或已经下架'); return }
      addToCart(this.goods, this.quantity)
      this.$toast.success('已加入购物车')
    },
    toCheckout() {
      if (!this.canExchange) { this.$toast('商品库存不足或已经下架'); return }
      this.$router.push({ path: '/pointsMall/checkout', query: { goodsId: this.goods.goodsId, quantity: this.quantity } })
    },
    backToMall() {
      this.$router.replace({ path: '/pointsMall', query: { tab: 0 } })
    }
  }
}
</script>

<style scoped lang="less">
.goods-detail-page { min-height: 100vh; padding-bottom: calc(82px + env(safe-area-inset-bottom)); background: #f5f7fa; }
.loading-wrap { padding: 100px 0; text-align: center; }
.cover-wrap { height: 280px; background: #eef2f5; }
.cover-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: #b7c0c9; }
.card { margin: 12px 16px 0; padding: 16px; border-radius: 14px; background: #fff; box-shadow: 0 5px 16px rgba(31, 45, 61, 0.05); }
.goods-main { position: relative; }
.goods-main h1 { margin: 6px 0 14px; color: #263442; font-size: 20px; line-height: 1.4; }
.type-tag { display: inline-flex; padding: 3px 8px; border-radius: 999px; color: #1677ff; background: #eaf4ff; font-size: 10px; }
.price-row { display: flex; align-items: center; justify-content: space-between; color: #9aa2aa; font-size: 11px; }
.price { display: flex; align-items: center; color: #ff9f43; }
.price strong { margin: 0 3px; font-size: 25px; }
.price span { font-size: 11px; }
.card h2 { margin: 0 0 14px; color: #263442; font-size: 16px; }
.detail-row { padding: 11px 0; display: flex; justify-content: space-between; border-bottom: 1px solid #f1f3f5; color: #8b949e; font-size: 13px; }
.detail-row:last-child { border-bottom: 0; }
.detail-row strong { color: #3c4650; font-weight: 500; }
.description-card p { margin: 0; color: #66717d; font-size: 13px; line-height: 1.8; white-space: pre-wrap; }
.detail-bottom { min-height: 64px; padding: 8px 14px calc(8px + env(safe-area-inset-bottom)); position: fixed; right: 0; bottom: 0; left: 0; z-index: 3; display: flex; align-items: center; gap: 9px; border-top: 1px solid #edf0f3; background: #fff; }
.home-action { width: 48px; border: 0; display: flex; align-items: center; flex-direction: column; color: #596572; background: transparent; font-size: 9px; }
.home-action /deep/ .van-icon { margin-bottom: 3px; font-size: 22px; }
.detail-bottom /deep/ .van-button { height: 40px; flex: 1; }
.cart-action { color: #3478f6; border-color: #3478f6; }
</style>
