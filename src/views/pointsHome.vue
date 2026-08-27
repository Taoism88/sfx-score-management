<!-- 商飞行积分管理系统首页 -->
<template>
  <div class="points-home">
    <!-- 顶部用户信息区域 -->
    <div class="header-section">
      <div class="user-info">
        <!-- <van-image
          round
          width="50px"
          height="50px"
          :src="require('@/assets/images/darkFeibao.png')"
          class="avatar"
        /> -->
        <span class="username">{{ user.name }}</span>
      </div>
      <!-- 右侧规则入口和飞机吉祥物占位 -->
      <div class="mascot-area">
        <span class="rule-entry" @click="handleShowRules">规则</span>
        <div class="mascot">
          <img :src="require('@/assets/images/feibao.png')" alt="mascot" />
        </div>
      </div>
    </div>

    <!-- 积分卡片 -->
    <div class="points-card">
      <div class="card-title">
        <van-icon name="star" color="#FFD700" size="25" />
        <div style="font-size: 16px; padding-left: 10px">我的积分</div>
      </div>
      <div class="points-value">{{ pointsValue }}</div>
      <div class="bill-link" @click="toBill">
        积分账单 <van-icon name="arrow" />
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content-body">
      <!-- 积分获取 -->
      <div class="section-title">积分获取</div>
      <div class="task-scroll-wrapper">
        <div class="task-list">
          <!-- 第一个卡片 -->
          <div class="task-card" @click="toFeedback()">
            <div class="task-content">
              <div class="task-icon yellow">
                <van-icon name="audio" color="#F4C042" size="24" />
              </div>
              <div class="task-info">
                <div class="task-name">反馈得积分</div>
                <div class="task-desc">有效反馈被采纳得积分</div>
              </div>
            </div>
            <van-button size="mini" round type="info" class="task-btn"
              >去反馈</van-button
            >
          </div>
          <!-- 第二个卡片 -->

          <div class="task-card" @click="toSignIn()">
            <div class="task-content">
              <div class="task-icon blue">
                <van-icon name="passed" color="#4A90E2" size="24" />
              </div>
              <div class="task-info">
                <div class="task-name">每日签到</div>

                <div class="task-desc">
                  {{ signedToday ? '今日已签到' : '连续签到奖励翻倍' }}
                </div>
              </div>
            </div>
            <van-button
              size="mini"
              round
              :type="signedToday ? 'default' : 'info'"
              class="task-btn"
            >
              {{ signedToday ? '已签到' : '去签到' }}
            </van-button>
          </div>
        </div>
      </div>

      <!-- 热门活动 -->
      <div class="section-title">热门活动</div>
      <div class="activity-grid">
        <div class="activity-card" @click="handleQuestionnaireEntry">
          <div class="activity-content">
            <div class="task-icon pink">
              <van-icon name="notes-o" color="#EE8A8B" size="24" />
            </div>
            <div class="task-info">
              <div class="task-name">问卷调查</div>
              <div class="task-desc">填写调查问卷得积分</div>
            </div>
          </div>
          <div>
            <van-button
                size="mini"
                round
                type="info"
                class="task-btn"
                :loading="surveyLoading"
                @click.stop="handleQuestionnaireEntry"
            >去完成</van-button
            >
          </div>
        </div>
        <div class="activity-card">敬请期待</div>
      </div>

      <!-- 积分商城 -->
      <div class="section-title mall-section-title">积分商城</div>
      <div class="mall-entry-card" @click="toPointsMall">
        <div class="mall-entry-icon">
          <van-icon name="shop-o" color="#3478F6" size="28" />
        </div>
        <div class="mall-entry-copy">
          <div class="mall-entry-name">积分商城</div>
          <div class="mall-entry-desc">积分兑换精选好物，更多商品持续上新</div>
        </div>
        <div class="mall-entry-action">
          去逛逛 <van-icon name="arrow" />
        </div>
      </div>
    </div>
    <div class="about-link" @click="goAboutUs">
      <van-icon
          name="info"
          size="16"
          color="#1989fa"
          style="margin-right: 6px"
      />
      关于我们
    </div>
    <van-dialog
        v-model="showComingSoon"
        title="提示"
        message="本期问卷已结束，感谢您的参与，更多活动敬请期待。"
        confirmButtonText="我知道了"
        @open="autoCloseDialog"
    />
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
import { Dialog, Button } from 'vant'
import {
  getPointsSummary,
  getRulesHtml,
  getSignInStatus,
  signIn,
  getSurveyList
} from '../api/points.js'
export default {
  components: {
    Dialog,
    Button
  },
  data() {
    return {
      showRules: false,
      rulesHtml: '', // 接口获取到的内容
      user: {},
      pointsValue: '',
      showComingSoon: false,
      timer: null,
      surveyLoading: false,
      signedToday: false,
      signInfo: null
    }
  },
  methods: {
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

    autoCloseDialog() {
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.showComingSoon = false
      }, 5000)
    },
    parseSurveyTime(value) {
      if (!value) return null

      const text = String(value).trim()
      const localDateTime = text.match(
        /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/
      )

      if (localDateTime) {
        const [, year, month, day, hour, minute, second] = localDateTime
        const timestamp = new Date(
          Number(year),
          Number(month) - 1,
          Number(day),
          Number(hour),
          Number(minute),
          Number(second)
        ).getTime()
        return Number.isNaN(timestamp) ? null : timestamp
      }

      const timestamp = Date.parse(text)
      return Number.isNaN(timestamp) ? null : timestamp
    },
    isSurveyAvailable(survey) {
      if (!survey || String(survey.status) !== '1') return false

      const now = Date.now()
      const shelfTime = this.parseSurveyTime(survey.shelfTime)
      const offShelfTime = this.parseSurveyTime(survey.offShelfTime)

      if (survey.shelfTime && shelfTime === null) return false
      if (survey.offShelfTime && offShelfTime === null) return false

      const hasStarted = shelfTime === null || shelfTime <= now
      const hasNotEnded = offShelfTime === null || now < offShelfTime
      return hasStarted && hasNotEnded
    },
    async hasAvailableSurvey() {
      const pageSize = 100
      let pageNum = 1
      let loadedCount = 0

      while (pageNum <= 100) {
        const res = await getSurveyList({ pageNum, pageSize })
        if (!res || res.code !== 200) {
          throw new Error((res && res.msg) || '获取问卷失败')
        }

        const source = res.data && typeof res.data === 'object' ? res.data : res
        const rows = Array.isArray(source.rows) ? source.rows : []
        if (rows.some((survey) => this.isSurveyAvailable(survey))) return true

        loadedCount += rows.length
        const total = Number(source.total)
        const reachedEnd = rows.length === 0
          || rows.length < pageSize
          || (Number.isFinite(total) && loadedCount >= total)
        if (reachedEnd) return false

        pageNum += 1
      }

      return false
    },
    async handleQuestionnaireEntry() {
      if (this.surveyLoading) return

      this.surveyLoading = true
      try {
        if (await this.hasAvailableSurvey()) {
          this.$router.push('/questionnaireList')
        } else {
          this.showComingSoon = true
        }
      } catch (error) {
        console.error('获取问卷失败', error)
        this.$toast.fail('问卷加载失败，请稍后重试')
      } finally {
        this.surveyLoading = false
      }
    },

    goAboutUs() {
      this.$router.push({ path: '/aboutUs' })
    },
    toBill() {
      this.$router.push('/pointsBill') // 假设路由路径
    },
    toFeedback() {
      this.$router.push('/feedbackHome') // 假设路由路径
    },
    toPointsMall() {
      this.$router.push('/pointsMall')
    },
    async toSignIn() {
      try {
        // 已签到
        if (this.signedToday) {
          this.$toast('您今日已签到')
          return
        }
        this.$toast.loading({
          message: '签到中...',
          forbidClick: true,
          duration: 0
        })
        const res = await signIn()
        if (res.code === 200) {
          const signData = res.data || {}
          this.signedToday = true
          this.signInfo = signData
          // 更新积分
          this.pointsValue = signData.availablePoints
          this.$dialog.alert({
            title: '签到成功',
            message: `恭喜获得${signData.rewardPoints || 0}积分\n已连续签到${
              signData.continuousDays || 1
            }天`
          })
        } else {
          this.$toast.fail(res.msg || '签到失败')
        }
      } catch (e) {
        console.error(e)
        this.$toast.fail('签到失败')
      } finally {
        this.$toast.clear()
      }
    },
    async getUserInfo() {
      const userDetailStr = sessionStorage.getItem('userDetail')
      if (!userDetailStr) {
        return
      }
      const userDetail = JSON.parse(userDetailStr)
      this.user = {
        name: userDetail?.nickName || userDetail?.userName || '',
        dept: userDetail?.dept?.deptName || ''
      }
      try {
        // 查询积分
        const pointRes = await getPointsSummary()
        console.log('pointRes', pointRes)
        if (pointRes.code === 200) {
          const pointData = pointRes.data || {}
          this.pointsValue = pointData.availablePoints ?? 0
        }
        // 查询签到状态
        const signRes = await getSignInStatus()
        console.log('signRes', signRes)
        if (signRes.code === 200) {
          const signData = signRes.data || {}
          this.signInfo = signData
          this.signedToday = Boolean(signData.signedToday)
        }
      } catch (e) {
        console.error(e)
      }
    }
  },
  created() {
    this.getUserInfo()
  },
  activated() {
    this.getUserInfo()
  },
  beforeDestroy() {
    if (this.timer) clearTimeout(this.timer)
  }
}
</script>

<style scoped lang="less">
.points-home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  background: linear-gradient(to bottom, #bde9ff 0%, #bde9ff 30%, #f7f8fa 50%);
  .header-section {
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    .user-info {
      display: flex;
      align-items: center;
    }
    .avatar {
      border: 2px solid #fff;
      border-radius: 8px; /* 还原图中的圆角头像 */
    }
    .username {
      margin-left: 12px;
      font-size: 20px;
      font-weight: bold;
      color: #333;
    }

    .mascot-area {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    .rule-entry {
      margin-right: 6px;
      margin-bottom: 2px;
      padding: 4px 8px;
      font-size: 14px;
      line-height: 20px;
      color: #333;
      cursor: pointer;
    }

    .mascot img {
      width: 120px;
      height: auto;
    }
  }
  .points-card {
    margin: 0 16px;
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    position: relative;
    z-index: 1;

    .card-title {
      display: flex;
      align-items: center;
      font-size: 15px;
      font-weight: bold;
    }
    .card-title span {
      margin-left: 5px;
    }
    .points-value {
      font-size: 36px;
      font-weight: bold;
      margin: 10px 0;
    }
    .bill-link {
      font-size: 16px;
      font-weight: bold;
      color: #999;
      display: flex;
      align-items: center;
    }
  }
  .content-body {
    padding: 20px 16px;
    background: #fff;
    margin-top: 10px; /* 衔接效果 */
    border-radius: 20px 20px 0 0;
    flex: 1;

    .section-title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 16px;
    }

    // /* 隐藏滚动条但保留滑动功能 */
    // .task-scroll-wrapper::-webkit-scrollbar {
    //   display: none;
    // }

    // .task-scroll-wrapper {
    //   width: 100%;
    //   overflow-x: auto;
    //   /* 开启移动端弹性滚动 */
    //   -webkit-overflow-scrolling: touch;
    //   margin-bottom: 24px;
    // }

    // .task-list {
    //   display: flex;
    //   /* 关键：右侧留出 padding，确保最后一个卡片滑到底时不会紧贴边缘 */
    //   padding: 4px 16px 12px 0;
    //   /* 这里的 flex-nowrap 强制不换行 */
    //   flex-wrap: nowrap;
    // }

    // .task-card {
    //   /* 关键：设置固定宽度或基础宽度，通过宽度控制第二个卡片的露出比例 */
    //   flex: 0 0 240px;
    //   background: #fff;
    //   border: 1px solid #f0f2f5;
    //   border-radius: 12px;
    //   padding: 12px;
    //   margin-right: 12px;
    //   display: flex;
    //   justify-content: space-between;
    //   align-items: center;
    //   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
    // }

    // .task-content {
    //   display: flex;
    //   align-items: center;
    // }
    /* 积分获取区域改为纵向排列 */
    .task-scroll-wrapper {
      width: 100%;
      overflow: visible;
      margin-bottom: 24px;
    }

    .task-list {
      display: flex;
      flex-direction: column;
      padding: 4px 0 12px 0;
    }

    .task-card {
      width: 100%;
      box-sizing: border-box;

      background: #fff;
      border: 1px solid #f0f2f5;
      border-radius: 12px;
      padding: 12px;

      display: flex;
      justify-content: space-between;
      align-items: center;

      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);

      margin-right: 0;
      margin-bottom: 12px;
    }

    /* 最后一张卡片不要额外间距 */
    .task-card:last-child {
      margin-bottom: 0;
    }

    /* 防止文字区域被按钮挤压 */
    .task-content {
      display: flex;
      align-items: center;
      flex: 1;
      min-width: 0;
    }

    .task-info {
      flex: 1;
      min-width: 0;
    }

    .task-btn {
      flex-shrink: 0;
      margin-left: 12px;
    }

    .task-icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 10px;
      flex-shrink: 0;
    }

    .task-icon.yellow {
      background: #fff9e6;
    }
    .task-icon.pink {
      background: #ffebec;
    }
    .task-icon.blue {
      background: #ebf3ff;
    }
    .task-icon.mall {
      background: #eef4ff;
    }
    .activity-content {
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      padding: 0 8px;
      box-sizing: border-box;
    }
    .task-name {
      font-size: 15px;
      font-weight: bold;
      margin-bottom: 5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .task-desc {
      font-size: 11px;
      color: #999;
      line-height: 1.2;
      /* 防止描述文字过长换行撑开高度 */
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .task-btn {
      background-color: #1989fa;
      border: none;
      height: 22px;
      padding: 0 10px;
      font-size: 11px;
      flex-shrink: 0;
    }

    .activity-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .activity-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 0;
      font-weight: bold;
      height: 100px;
      background: #f7f8fa;
      border-radius: 12px;
    }

    .activity-card .task-icon {
      width: 40px;
      height: 40px;
      margin-right: 8px;
    }

    .activity-card .task-desc {
      display: block;
      overflow: visible;
      font-size: clamp(9px, 2.6vw, 11px);
      line-height: 1.35;
      font-weight: 400;
      white-space: normal;
      word-break: break-word;
    }

    .mall-section-title {
      margin-top: 26px;
    }

    .mall-entry-card {
      min-height: 92px;
      padding: 16px;
      display: flex;
      align-items: center;
      border: 1px solid #f0f2f5;
      border-radius: 14px;
      background: #f7f8fa;
      box-shadow: none;
    }

    .mall-entry-icon {
      width: 52px;
      height: 52px;
      flex: 0 0 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      background: #ebf3ff;
    }

    .mall-entry-copy {
      min-width: 0;
      margin-left: 13px;
      flex: 1;
    }

    .mall-entry-name {
      margin-bottom: 6px;
      color: #263442;
      font-size: 16px;
      font-weight: bold;
    }

    .mall-entry-desc {
      overflow: hidden;
      color: #8c98a5;
      font-size: 11px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mall-entry-action {
      margin-left: 10px;
      display: flex;
      align-items: center;
      color: #3478f6;
      font-size: 12px;
      white-space: nowrap;
    }

    @media (max-width: 360px) {
      .activity-grid {
        gap: 8px;
      }

      .activity-content {
        padding: 0 4px;
      }

      .activity-card .task-icon {
        width: 36px;
        height: 36px;
        margin-right: 6px;
      }

      .activity-card .task-desc {
        font-size: 9px;
      }
    }
  }
}

.about-link {
  align-self: center;
  margin: 24px 0 calc(20px + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #1989fa;
  transition: color 0.2s;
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
