<!-- 积分账单 -->
<template>
  <div class="points-bill">
    <!-- 顶层积分卡片复用 -->
    <div class="top-card-wrap">
      <div class="bill-actions">
        <span class="bill-rule" @click="handleShowRules">规则</span>
      </div>
      <div class="points-card mini">
        <div class="card-title">
          <van-icon name="star" color="#FFD700" size="25" />
          <span style="font-size: 16px; padding-left: 10px">我的积分</span>
        </div>
        <div class="points-value">{{ myPoints || 0 }}</div>
      </div>
    </div>

    <!-- 列表区域 -->
    <div class="list-container">
      <!-- 如果没有数据，展示空状态（可选增强体验） -->
      <van-empty v-if="billData.length === 0" description="暂无积分收支记录" />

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
            :class="['detail-item', item.itemClass]"
          >
            <div class="item-left">
              <div class="item-title">{{ item.title }}</div>
              <div class="item-remark">{{ item.remark }}</div>
              <div class="item-date">{{ item.date }}</div>
            </div>
            <div class="item-right">
              <div class="item-change" :style="{ color: item.color }">
                {{ item.sign }} {{ item.amount }}
              </div>
              <div class="item-remain">剩余 {{ item.remain }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <van-popup
      v-model="showRules"
      closeable
      position="bottom"
      round
      :style="{ height: '80%' }"
    >
      <div class="rules-container">
        <div class="rules-content rich-html" v-html="rulesHtml" />
      </div>
      <div class="footer-btn">
        <van-button block round type="info" @click="showRules = false"
          >我知道了</van-button
        >
      </div>
    </van-popup>
  </div>
</template>

<script>
import { getLedgersList, getRulesHtml } from '../../api/points.js'
export default {
  data() {
    return {
      showRules: false,
      rulesHtml: '', // 接口获取到的内容
      params: {
        ledgerType: '',
        bizType: '',
        sourceNo: ''
      },
      myPoints: 0,
      billData: [] // 初始设置为空数组，等待接口数据注入
    }
  },
  methods: {
    // 获取规则接口
    async handleShowRules() {
      try {
        this.$toast.loading({
          message: '加载中...',
          forbidClick: true,
          duration: 0
        })

        const res = await getRulesHtml()

        if (res.code === 200) {
          this.rulesHtml = res.data.contentHtml || ''
        }

        this.showRules = true
      } catch (error) {
        this.$toast.fail('获取规则失败')
      } finally {
        this.$toast.clear()
      }
    },
    getList() {
      getLedgersList(this.params)
        .then((res) => {
          if (res.code === 200 && res.data) {
            this.myPoints = res.data.myPoints
            const records = res.data.monthRecords || []

            this.billData = records.map((record, index) => {
              const dateArr = record.yearMonth.split('-')
              const formattedMonth = `${dateArr[0]}年${parseInt(dateArr[1])}月`

              return {
                month: formattedMonth,
                income: record.gainPoints || 0,
                outcome: record.consumePoints || 0,
                expanded: index === 0,

                // 映射内层明细
                details: (record.detailRecords || []).map((detail) => {
                  // 核心逻辑：根据后端定义判定符号与颜色
                  let sign = '+'
                  let color = '#ff976a' // 增加/初始化 动向颜色（橙色）

                  if (['2', '3'].includes(detail.ledgerType)) {
                    // 2-扣减, 3-过期 确认为减少
                    sign = '-'
                    color = '#333' // 减少动向颜色（黑色/灰色）
                  } else if (detail.ledgerType === '4') {
                    // 4-调整 动向视后端返回的数字正负而定
                    sign = detail.changePoints < 0 ? '-' : '+'
                    color = detail.changePoints < 0 ? '#333' : '#ff976a'
                  } else {
                    // 1-发放, 5-初始化 确认为增加
                    sign = '+'
                    color = '#ff976a'
                  }

                  return {
                    title: detail.bizName,
                    remark: detail.remark,
                    date: detail.createTime
                      ? detail.createTime.split(' ')[0]
                      : '',
                    // 使用 Math.abs 转换为绝对值，符号由上面的逻辑全权控制
                    amount: Math.abs(detail.changePoints),
                    remain: detail.afterPoints,
                    sign: sign, // 注入符号
                    color: color // 注入颜色
                  }
                })
              }
            })
          }
        })
        .catch((err) => {
          console.error('获取积分流水失败：', err)
        })
    }
  },
  mounted() {
    this.getList()
  }
}
</script>

<style scoped lang="less">
/* 你原本的样式保持不变即可 */
.points-bill {
  min-height: 100vh;
  background-color: #fff;
}
.top-card-wrap {
  background: #bde9ff;
  padding: 10px 16px 20px;
}
.bill-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  min-height: 28px;
  margin-bottom: 4px;
}
.bill-rule {
  padding: 4px 8px;
  font-size: 14px;
  line-height: 20px;
  color: #333;
  cursor: pointer;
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
  font-weight: bold;
  color: #333;
  margin-bottom: 2px;
}
.item-remark {
  font-size: 14px;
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

.rules-content {
  padding: 20px;
  font-size: 14px;
  line-height: 1.8;
  color: #333;
  word-break: break-word;
  .rich-html /deep/ img {
    max-width: 100% !important;
    height: auto !important;
    display: block;
    margin: 10px auto;
  }

  .rich-html /deep/ table {
    width: 100% !important;
    display: block;
    overflow-x: auto;
  }

  .rich-html /deep/ p {
    margin-bottom: 10px;
  }

  .rich-html /deep/ ul,
  .rich-html /deep/ ol {
    padding-left: 20px;
  }

  .rich-html /deep/ h1,
  .rich-html /deep/ h2,
  .rich-html /deep/ h3,
  .rich-html /deep/ h4 {
    margin: 12px 0;
  }
  h3 {
    text-align: center;
    margin-bottom: 20px;
  }
  pre {
    white-space: pre-wrap; // 自动换行
    word-wrap: break-word;
    font-size: 14px;
    line-height: 1.8;
    color: #666;
    font-family: sans-serif;
  }
}
.rules-container {
  padding: 16px;
  color: #333;
  line-height: 1.6;
  h3 {
    font-size: 18px;
    color: #1989fa;
    margin: 20px 0 10px;
    border-left: 4px solid #1989fa;
    padding-left: 10px;
  }
  h4 {
    font-size: 15px;
    margin: 15px 0 8px;
    color: #444;
  }
  p {
    font-size: 14px;
    color: #666;
    margin-bottom: 8px;
  }
  strong {
    color: #333;
  }
}
.footer-btn {
  flex-shrink: 0;
  padding: 16px;
  padding-bottom: calc(16px + constant(safe-area-inset-bottom));
  padding-bottom: calc(16px + env(safe-area-inset-bottom));
  background: #fff;
}
</style>
