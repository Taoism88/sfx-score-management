<!-- 积分账单 -->
<template>
  <div class="points-bill">
    <van-nav-bar
      title="积分收支记录"
      left-arrow
      @click-left="onBack"
      class="custom-nav"
    >
      <template #right>
        <span class="nav-rule">规则</span>
      </template>
    </van-nav-bar>

    <!-- 顶层积分卡片复用 -->
    <div class="top-card-wrap">
      <div class="points-card mini">
        <div class="card-title">
          <van-icon name="star" color="#FFD700" size="25" />
          <span style="font-size: 16px; padding-left: 10px">我的积分</span>
        </div>
        <div class="points-value">100</div>
      </div>
    </div>

    <!-- 列表区域 -->
    <div class="list-container">
      <div v-for="(group, index) in billData" :key="index" class="month-group">
        <!-- 月度统计头部 -->
        <div class="month-header" @click="group.expanded = !group.expanded">
          <span class="month-text">{{ group.month }}</span>
          <div class="month-stats">
            收获 <span class="num highlight">{{ group.income }}</span> 消耗
            <span class="num">{{ group.outcome }}</span>
            <van-icon :name="group.expanded ? 'arrow-up' : 'arrow-down'" />
          </div>
        </div>

        <!-- 具体的明细项 -->
        <div v-show="group.expanded" class="detail-list">
          <div
            v-for="(item, idx) in group.details"
            :key="idx"
            class="detail-item"
          >
            <div class="item-left">
              <div class="item-title">{{ item.title }}</div>
              <div class="item-date">{{ item.date }}</div>
            </div>
            <div class="item-right">
              <div class="item-change">+ {{ item.amount }}</div>
              <div class="item-remain">剩余{{ item.remain }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      billData: [
        {
          month: '2026年3月',
          income: 20,
          outcome: 0,
          expanded: true,
          details: [
            {
              title: '填写调查问卷',
              date: '2026-03-02',
              amount: 10,
              remain: 100
            },
            {
              title: '反馈有效建议',
              date: '2026-03-01',
              amount: 10,
              remain: 90
            }
          ]
        },
        {
          month: '2026年2月',
          income: 0,
          outcome: 0,
          expanded: false,
          details: []
        },
        {
          month: '2026年1月',
          income: 0,
          outcome: 0,
          expanded: false,
          details: []
        },
        {
          month: '2025年12月',
          income: 0,
          outcome: 0,
          expanded: false,
          details: []
        }
      ]
    }
  },
  methods: {
    onBack() {
      this.$router.back()
    }
  }
}
</script>

<style scoped lang="less">
.points-bill {
  min-height: 100vh;
  background-color: #fff;
}

.custom-nav {
  background: #bde9ff !important;
}

.top-card-wrap {
  background: #bde9ff;
  padding: 10px 16px 20px;
}

.points-card.mini {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
}
.points-card .points-value {
  font-size: 28px;
  margin: 5px 0 0;
}

.list-container {
  padding: 16px;
}

.month-group {
  margin-bottom: 12px;
}

.month-header {
  background-color: #d6f1ff;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.month-text {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.month-stats {
  font-size: 13px;
  color: #666;
  display: flex;
  align-items: center;
}
.month-stats .num {
  font-size: 22px;
  color: #333;
  margin: 0 8px 0 4px;
  font-weight: 500;
}
.month-stats .num.highlight {
  font-weight: bold;
}

.detail-list {
  padding: 4px 8px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f2f3f5;
}

.item-title {
  font-size: 15px;
  color: #333;
  margin-bottom: 4px;
}
.item-date {
  font-size: 12px;
  color: #999;
}

.item-right {
  text-align: right;
}
.item-change {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}
.item-remain {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}
</style>
