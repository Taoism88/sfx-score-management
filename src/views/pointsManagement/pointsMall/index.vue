<template>
  <div class="mall-page">
    <div v-show="activeTab === 0" class="mall-panel">
    <section class="mall-hero">
      <div>
        <div class="hero-label">积分好物</div>
        <h1>用积分，兑换小惊喜</h1>
        <p>精选实物与虚拟权益，更多商品持续上新</p>
      </div>
      <div class="hero-points">
        <span>可用积分</span>
        <strong>{{ pointsValue }}</strong>
      </div>
    </section>

    <section class="mall-toolbar">
      <van-search
        v-model.trim="query.goodsName"
        shape="round"
        placeholder="搜索商品名称"
        show-action
        @search="handleSearch"
        @clear="loadGoods"
      >
        <template #action>
          <div class="search-action" @click="handleSearch">搜索</div>
        </template>
      </van-search>
      <div class="type-tabs">
        <button
          v-for="item in typeOptions"
          :key="item.value"
          :class="['type-tab', { active: query.goodsType === item.value }]"
          type="button"
          @click="selectType(item.value)"
        >
          {{ item.label }}
        </button>
      </div>
    </section>

    <section class="goods-section">
      <div class="section-heading">
        <div>
          <h2>精选商品</h2>
          <p>所有商品均由积分兑换</p>
        </div>
        <span>{{ goodsList.length }} 件</span>
      </div>

      <div v-if="loading" class="loading-wrap">
        <van-loading type="spinner" color="#1989fa">加载商品中</van-loading>
      </div>
      <van-empty
        v-else-if="goodsList.length === 0"
        image="search"
        description="暂无可兑换商品"
      />
      <div v-else class="goods-grid">
        <article
          v-for="goods in goodsList"
          :key="goods.goodsId"
          class="goods-card"
          @click="toDetail(goods.goodsId)"
        >
          <div class="goods-cover">
            <van-image
              width="100%"
              height="100%"
              fit="cover"
              :src="goods.coverUrl"
            >
              <template #error>
                <div class="cover-placeholder">
                  <van-icon name="photo-o" size="28" />
                </div>
              </template>
              <template #loading>
                <van-loading type="spinner" size="20" />
              </template>
            </van-image>
            <span class="goods-type">{{ formatGoodsType(goods.goodsType) }}</span>
          </div>
          <div class="goods-info">
            <h3>{{ goods.goodsName || '未命名商品' }}</h3>
            <div class="goods-meta">
              <div class="goods-price">
                <van-icon name="star" />
                <strong>{{ goods.pointsPrice || 0 }}</strong>
                <span>积分</span>
              </div>
              <span class="goods-stock">库存 {{ goods.stockAvailable || 0 }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
    </div>

    <div v-show="activeTab === 1" class="mall-panel category-panel">
      <section class="subpage-heading">
        <span>商品分类</span>
        <small>按类型查找积分好物</small>
      </section>
      <div class="category-layout">
        <aside class="category-menu">
          <button
            v-for="item in typeOptions"
            :key="item.value"
            :class="{ active: query.goodsType === item.value }"
            type="button"
            @click="selectType(item.value)"
          >{{ item.label }}</button>
        </aside>
        <section class="category-content">
          <div class="category-title">{{ currentTypeLabel }}<span>{{ goodsList.length }} 件</span></div>
          <div v-if="loading" class="loading-wrap"><van-loading type="spinner" color="#1989fa" /></div>
          <van-empty v-else-if="goodsList.length === 0" image="search" description="暂无商品" />
          <template v-else>
            <article v-for="goods in goodsList" :key="goods.goodsId" class="category-goods" @click="toDetail(goods.goodsId)">
              <van-image class="category-cover" fit="cover" :src="goods.coverUrl">
                <template #error><van-icon name="photo-o" size="24" /></template>
              </van-image>
              <div class="category-copy">
                <strong>{{ goods.goodsName || '未命名商品' }}</strong>
                <span>{{ goods.pointsPrice || 0 }} 积分</span>
                <small>库存 {{ goods.stockAvailable || 0 }}</small>
              </div>
            </article>
          </template>
        </section>
      </div>
    </div>

    <div v-show="activeTab === 2" class="mall-panel cart-panel">
      <section class="cart-account">
        <div class="cart-points">
          <span>剩余可用积分</span>
          <strong><van-icon name="star-o" /> {{ pointsValue }}</strong>
        </div>
        <div class="cart-address" @click="toCheckout">
          <span>收货信息</span>
          <div><van-icon name="location-o" /><strong>{{ receiverText }}</strong><van-icon name="arrow" /></div>
        </div>
      </section>
      <section class="cart-toolbar">
        <span>当前共有<strong>{{ cartTotalQuantity }}</strong>件商品</span>
        <div><button type="button" @click="toggleCartEdit">{{ cartEditing ? '完成' : '编辑' }}</button></div>
      </section>
      <section v-if="cartItems.length === 0" class="cart-empty">
        <van-empty image="default" description="您的购物车空空如也，快去逛逛吧！">
          <van-button round type="info" size="small" @click="activeTab = 0">去逛逛</van-button>
        </van-empty>
      </section>
      <section v-else class="cart-list">
        <article v-for="item in cartItems" :key="item.goodsId" class="cart-item">
          <van-checkbox v-model="item.selected" checked-color="#3478f6" @change="saveCartState" />
          <van-image class="cart-cover" fit="cover" :src="item.coverUrl"><template #error><van-icon name="photo-o" /></template></van-image>
          <div class="cart-copy">
            <strong>{{ item.goodsName }}</strong>
            <span>{{ formatGoodsType(item.goodsType) }} · 库存 {{ item.stockAvailable }}</span>
            <div><b>{{ item.pointsPrice }} 积分</b><van-stepper v-model="item.quantity" integer :min="1" :max="Math.max(1, Number(item.stockAvailable) || 1)" @change="saveCartState" /></div>
          </div>
          <button v-if="cartEditing" class="cart-delete" type="button" @click="removeCartItem(item.goodsId)">删除</button>
        </article>
      </section>
      <section class="cart-checkout">
        <van-checkbox v-model="allCartSelected" checked-color="#3478f6">全选</van-checkbox>
        <div class="checkout-total"><strong>合计：{{ cartTotalPoints }} 积分</strong><small>共 {{ selectedCartQuantity }} 件商品</small></div>
        <van-button round type="info" :disabled="selectedCartItems.length === 0" @click="toCheckout">下一步</van-button>
      </section>
    </div>

    <div v-show="activeTab === 3" class="mall-panel mine-panel">
      <section class="mine-card">
        <div class="mine-avatar"><van-icon name="user-o" size="30" /></div>
        <div class="mine-copy"><strong>{{ user.name || '积分用户' }}</strong><span>{{ user.dept || '欢迎来到积分商城' }}</span></div>
      </section>
      <section class="mine-points"><span>当前可用积分</span><strong>{{ pointsValue }}</strong></section>
      <section class="order-card">
        <div class="order-heading"><strong>我的订单</strong><button type="button" @click="toOrders('')">全部订单 <van-icon name="arrow" /></button></div>
        <div class="order-status-list">
          <button type="button" @click="toOrders('0')"><van-icon name="description" /><span>待确认</span></button>
          <button type="button" @click="toOrders('1')"><van-icon name="logistics" /><span>待领取</span></button>
          <button type="button" @click="toOrders('2')"><van-icon name="gift-o" /><span>已领取</span></button>
          <button type="button" @click="toOrders('3')"><van-icon name="orders-o" /><span>已取消</span></button>
        </div>
      </section>
    </div>

    <van-tabbar v-model="activeTab" class="basic-tabbar" fixed safe-area-inset-bottom active-color="#3478f6" inactive-color="#6f7782">
      <van-tabbar-item icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item icon="apps-o">分类</van-tabbar-item>
      <van-tabbar-item icon="cart-o">购物车</van-tabbar-item>
      <van-tabbar-item icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
import { getPointsSummary } from '@/api/points'
import { getGoodsList } from '@/api/pointsMall'
import { getCart, getReceiver, removeCartItems, saveCart } from '@/utils/pointsMallCart'

export default {
  name: 'PointsMall',
  data() {
    return {
      activeTab: 0,
      loading: false,
      pointsValue: 0,
      user: {},
      goodsList: [],
      cartItems: [],
      cartEditing: false,
      receiver: getReceiver(),
      query: {
        goodsName: '',
        goodsType: ''
      },
      typeOptions: [
        { label: '全部', value: '' },
        { label: '实物商品', value: 'physical' },
        { label: '虚拟权益', value: 'virtual' }
      ]
    }
  },
  created() {
    this.activeTab = Number(this.$route.query.tab) || 0
    this.loadCart()
    this.loadUser()
    this.loadPage()
  },
  computed: {
    currentTypeLabel() {
      const option = this.typeOptions.find((item) => item.value === this.query.goodsType)
      return option ? option.label : '全部'
    },
    selectedCartItems() {
      return this.cartItems.filter((item) => item.selected)
    },
    cartTotalQuantity() {
      return this.cartItems.reduce((total, item) => total + Number(item.quantity || 0), 0)
    },
    selectedCartQuantity() {
      return this.selectedCartItems.reduce((total, item) => total + Number(item.quantity || 0), 0)
    },
    cartTotalPoints() {
      return this.selectedCartItems.reduce((total, item) => total + Number(item.pointsPrice || 0) * Number(item.quantity || 0), 0)
    },
    receiverText() {
      const receiver = this.receiver || {}
      return receiver.receiverName && receiver.receiverMobile ? `${receiver.receiverName} ${receiver.receiverMobile}` : '请先完善收货信息'
    },
    allCartSelected: {
      get() { return this.cartItems.length > 0 && this.cartItems.every((item) => item.selected) },
      set(value) {
        this.cartItems.forEach((item) => { item.selected = value })
        this.saveCartState()
      }
    }
  },
  methods: {
    loadCart() {
      this.cartItems = getCart().map((item) => ({ ...item, selected: item.selected !== false }))
      this.receiver = getReceiver()
    },
    loadUser() {
      try {
        const detail = JSON.parse(sessionStorage.getItem('userDetail') || '{}')
        this.user = {
          name: detail.nickName || detail.userName || '',
          dept: (detail.dept && detail.dept.deptName) || ''
        }
      } catch (error) {
        this.user = {}
      }
    },
    async loadPage() {
      await Promise.all([this.loadPoints(), this.loadGoods()])
    },
    async loadPoints() {
      try {
        const res = await getPointsSummary()
        if (res && res.code === 200) {
          const data = res.data || {}
          this.pointsValue = data.availablePoints ?? data.totalPoints ?? 0
        }
      } catch (error) {
        console.error('查询积分失败', error)
      }
    },
    async loadGoods() {
      this.loading = true
      try {
        const keyword = String(this.query.goodsName || '').trim()
        const res = await getGoodsList({ ...this.query, goodsName: keyword })
        if (!res || res.code !== 200) {
          throw new Error((res && res.msg) || '商品加载失败')
        }
        const data = res.data
        let goodsList = []
        if (Array.isArray(data)) {
          goodsList = data
        } else if (data && Array.isArray(data.rows)) {
          goodsList = data.rows
        } else if (Array.isArray(res.rows)) {
          goodsList = res.rows
        }
        this.goodsList = keyword
            ? goodsList.filter((item) => String(item.goodsName || '').includes(keyword))
            : goodsList
      } catch (error) {
        console.error('查询商品失败', error)
        this.goodsList = []
        this.$toast.fail(error.message || '商品加载失败')
      } finally {
        this.loading = false
      }
    },
    handleSearch() {
      this.query.goodsName = String(this.query.goodsName || '').trim()
      this.loadGoods()
    },
    selectType(type) {
      if (this.query.goodsType === type) return
      this.query.goodsType = type
      this.loadGoods()
    },
    formatGoodsType(type) {
      return type === 'virtual' ? '虚拟权益' : '实物商品'
    },
    toDetail(goodsId) {
      this.$router.push(`/pointsMall/goods/${goodsId}`)
    },
    saveCartState() {
      saveCart(this.cartItems)
    },
    toggleCartEdit() {
      this.cartEditing = !this.cartEditing
    },
    removeCartItem(goodsId) {
      this.cartItems = removeCartItems([goodsId])
    },
    toCheckout() {
      const selectedIds = this.selectedCartItems.map((item) => item.goodsId)
      if (!selectedIds.length) {
        if (!this.cartItems.length) this.$toast('请先添加需要兑换的商品')
        else this.$toast('请选择需要兑换的商品')
        return
      }
      this.saveCartState()
      this.$router.push({ path: '/pointsMall/checkout', query: { goodsIds: selectedIds.join(',') } })
    },
    toOrders(status) {
      this.$router.push({ path: '/pointsMall/orders', query: { orderStatus: status } })
    },
    showUnavailable() {
      this.$toast('该功能暂未开放')
    }
  }
}
</script>

<style scoped lang="less">
.mall-page {
  min-height: 100vh;
  padding-bottom: calc(88px + env(safe-area-inset-bottom));
  overflow-x: hidden;
  background: #f5f7fa;
}
.mall-panel { min-height: calc(100vh - 88px); }
.mall-hero {
  min-height: 148px;
  padding: 24px 20px 28px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #1f2d3d;
  background: linear-gradient(135deg, #c8edff 0%, #eaf7ff 58%, #fff3dd 100%);
}
.hero-label {
  display: inline-flex;
  padding: 4px 9px;
  border-radius: 999px;
  color: #1677ff;
  background: rgba(255, 255, 255, 0.72);
  font-size: 12px;
}
.mall-hero h1 {
  margin: 10px 0 6px;
  font-size: 23px;
  line-height: 1.25;
}
.mall-hero p {
  max-width: 220px;
  margin: 0;
  color: #607080;
  font-size: 12px;
  line-height: 1.5;
}
.hero-points {
  align-self: flex-end;
  min-width: 92px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 8px 18px rgba(42, 107, 145, 0.08);
}
.hero-points span {
  display: block;
  color: #7c8793;
  font-size: 10px;
}
.hero-points strong {
  display: block;
  margin-top: 2px;
  color: #1677ff;
  font-size: 24px;
}
.mall-toolbar {
  margin: -14px 16px 0;
  padding: 8px 10px 12px;
  position: relative;
  z-index: 1;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 8px 24px rgba(31, 45, 61, 0.08);
}
.mall-toolbar /deep/ .van-search {
  padding: 4px 0 10px;
}
.search-action {
  height: 34px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  border-radius: 17px;
  color: #fff;
  background: linear-gradient(135deg, #3478f6, #61adff);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
.type-tabs {
  display: flex;
  gap: 8px;
}
.type-tab {
  flex: 1;
  height: 30px;
  padding: 0 6px;
  border: 0;
  border-radius: 9px;
  color: #7c8793;
  background: #f5f7fa;
  font-size: 11px;
}
.type-tab.active {
  color: #1677ff;
  background: #eaf4ff;
  font-weight: 600;
}
.goods-section {
  padding: 22px 16px 0;
}
.section-heading {
  margin-bottom: 14px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}
.section-heading h2 {
  margin: 0 0 3px;
  font-size: 18px;
}
.section-heading p,
.section-heading > span {
  margin: 0;
  color: #99a1aa;
  font-size: 10px;
}
.goods-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.goods-card {
  overflow: hidden;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 5px 16px rgba(31, 45, 61, 0.06);
}
.goods-cover {
  height: 128px;
  position: relative;
  overflow: hidden;
  background: #f2f5f8;
}
.cover-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #b7c0c9;
}
.goods-type {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 7px;
  border-radius: 999px;
  color: #1677ff;
  background: rgba(255, 255, 255, 0.9);
  font-size: 9px;
}
.goods-info {
  padding: 11px;
}
.goods-info h3 {
  height: 38px;
  margin: 0 0 8px;
  overflow: hidden;
  color: #263442;
  font-size: 13px;
  line-height: 19px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.goods-meta,
.goods-price {
  display: flex;
  align-items: center;
}
.goods-meta {
  justify-content: space-between;
  gap: 5px;
}
.goods-price {
  color: #ff9f43;
}
.goods-price strong {
  margin: 0 2px;
  font-size: 17px;
}
.goods-price span,
.goods-stock {
  font-size: 9px;
}
.goods-stock {
  color: #a0a7af;
  white-space: nowrap;
}
.loading-wrap {
  padding: 60px 0;
  text-align: center;
}
.subpage-heading { padding: 24px 20px 18px; display: flex; flex-direction: column; color: #263442; background: linear-gradient(135deg, #c8edff, #edf8ff); }
.subpage-heading span { font-size: 22px; font-weight: bold; }
.subpage-heading small { margin-top: 6px; color: #73808d; }
.category-layout { min-height: calc(100vh - 154px); display: flex; background: #fff; }
.category-menu { width: 92px; flex: 0 0 92px; background: #f5f7fa; }
.category-menu button { width: 100%; height: 54px; border: 0; color: #687583; background: transparent; font-size: 12px; }
.category-menu button.active { position: relative; color: #1677ff; background: #fff; font-weight: bold; }
.category-menu button.active::before { width: 3px; height: 22px; position: absolute; top: 16px; left: 0; border-radius: 0 3px 3px 0; background: #1677ff; content: ''; }
.category-content { min-width: 0; padding: 16px 14px; flex: 1; }
.category-title { margin-bottom: 12px; color: #263442; font-size: 15px; font-weight: bold; }
.category-title span { margin-left: 5px; color: #a0a8b1; font-size: 10px; font-weight: normal; }
.category-goods { margin-bottom: 12px; padding: 10px; display: flex; border: 1px solid #edf0f4; border-radius: 12px; background: #fff; }
.category-cover { width: 72px; height: 72px; flex: 0 0 72px; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 9px; color: #b5bec8; background: #f4f6f8; }
.category-copy { min-width: 0; margin-left: 11px; display: flex; flex: 1; flex-direction: column; }
.category-copy strong { overflow: hidden; color: #303b47; font-size: 13px; text-overflow: ellipsis; white-space: nowrap; }
.category-copy span { margin-top: auto; color: #ff943d; font-size: 14px; font-weight: bold; }
.category-copy small { margin-top: 3px; color: #a1a8b0; font-size: 9px; }
.cart-panel { padding-bottom: 72px; box-sizing: border-box; position: relative; background: #fff; }
.cart-account { min-height: 88px; display: grid; grid-template-columns: 34% 66%; border-bottom: 1px solid #eef1f4; background: #fff; }
.cart-points, .cart-address { padding: 16px; display: flex; flex-direction: column; justify-content: center; }
.cart-points { border-right: 1px solid #eef1f4; }
.cart-account span { margin-bottom: 8px; color: #9aa3ad; font-size: 11px; }
.cart-points strong { color: #273442; font-size: 16px; }
.cart-address div { min-width: 0; display: flex; align-items: center; color: #65717e; }
.cart-address div strong { margin: 0 6px; overflow: hidden; flex: 1; font-size: 12px; text-overflow: ellipsis; white-space: nowrap; }
.cart-toolbar { height: 52px; padding: 0 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f2f3f5; }
.cart-toolbar span { color: #313c47; font-size: 14px; }
.cart-toolbar span strong { margin: 0 2px; color: #1677ff; }
.cart-toolbar button { padding: 5px 8px; border: 0; color: #2c64d8; background: transparent; font-size: 13px; }
.cart-empty { padding-top: 13vh; }
.cart-list { padding: 12px 14px 118px; background: #f5f7fa; }
.cart-item { margin-bottom: 10px; padding: 12px; position: relative; display: flex; align-items: center; border-radius: 13px; background: #fff; box-shadow: 0 4px 14px rgba(31, 45, 61, 0.05); }
.cart-cover { width: 68px; height: 68px; margin: 0 10px; flex: 0 0 68px; overflow: hidden; border-radius: 9px; background: #f2f4f6; }
.cart-copy { min-width: 0; flex: 1; display: flex; flex-direction: column; }
.cart-copy > strong { overflow: hidden; color: #303b47; font-size: 13px; text-overflow: ellipsis; white-space: nowrap; }
.cart-copy > span { margin: 5px 0 9px; color: #9ba4ad; font-size: 9px; }
.cart-copy > div { display: flex; align-items: center; justify-content: space-between; }
.cart-copy b { color: #ff943d; font-size: 12px; }
.cart-copy /deep/ .van-stepper__input { width: 28px; }
.cart-delete { margin-left: 6px; border: 0; color: #ee5d5d; background: transparent; font-size: 11px; }
.cart-checkout { min-height: 64px; padding: 8px 14px; position: fixed; right: 0; bottom: calc(74px + env(safe-area-inset-bottom)); left: 0; z-index: 2; display: flex; align-items: center; border-top: 1px solid #edf0f3; background: #fff; }
.select-all { display: flex; align-items: center; color: #7d8791; font-size: 12px; }
.check-circle { width: 20px; height: 20px; margin-right: 6px; border: 1px solid #c8cfd6; border-radius: 50%; }
.checkout-total { margin-left: auto; margin-right: 10px; display: flex; flex-direction: column; align-items: flex-end; }
.checkout-total strong { color: #303a45; font-size: 12px; }
.checkout-total small { margin-top: 3px; color: #9ca4ac; font-size: 9px; }
.cart-checkout /deep/ .van-button { min-width: 88px; }
.mine-panel { padding-bottom: 28px; box-sizing: border-box; background: #f5f7fa; }
.mine-card { padding: 22px 18px; display: flex; align-items: center; border-radius: 16px; color: #fff; background: linear-gradient(135deg, #2a6be6, #58a9ff); box-shadow: 0 10px 24px rgba(42, 107, 230, 0.2); }
.mine-avatar { width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: rgba(255, 255, 255, 0.22); }
.mine-copy { min-width: 0; margin-left: 13px; display: flex; flex-direction: column; }
.mine-copy strong { font-size: 18px; }
.mine-copy span { margin-top: 5px; overflow: hidden; color: rgba(255, 255, 255, 0.8); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.mine-points { margin: 14px 16px 0; padding: 18px; display: flex; align-items: center; justify-content: space-between; border-radius: 14px; background: #fff; }
.mine-points span { color: #7a8794; font-size: 12px; }
.mine-points strong { color: #1677ff; font-size: 26px; }
.mine-card { margin: 0 16px; border-radius: 0 0 18px 18px; }
.order-card { margin: 14px 16px 0; padding: 18px 16px 20px; border-radius: 16px; background: #fff; }
.order-heading { display: flex; align-items: center; justify-content: space-between; }
.order-heading strong { color: #303a45; font-size: 16px; }
.order-heading button { border: 0; color: #8c96a0; background: transparent; font-size: 11px; }
.order-status-list { margin-top: 20px; display: grid; grid-template-columns: repeat(4, 1fr); }
.order-status-list button { border: 0; display: flex; align-items: center; flex-direction: column; color: #394550; background: transparent; font-size: 11px; }
.order-status-list button /deep/ .van-icon { margin-bottom: 8px; color: #35404b; font-size: 27px; }
.mall-page /deep/ .basic-tabbar { padding-bottom: calc(24px + env(safe-area-inset-bottom)); }
.mall-page /deep/ .van-tabbar-item__icon { font-size: 23px; }
.mall-page /deep/ .van-tabbar-item__text { margin-top: 1px; font-size: 10px; }
</style>
