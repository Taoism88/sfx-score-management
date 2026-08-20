<template>
  <div class="questionnaire-page">
    <van-nav-bar
      title="问卷调查"
      left-arrow
      class="custom-nav"
      @click-left="onBack"
    />

    <div class="page-banner">
      <div class="banner-icon">
        <van-icon name="notes-o" color="#ee8a8b" size="26" />
      </div>
      <div class="banner-text">
        <div class="banner-title">问卷调查</div>
        <div class="banner-desc">请选择问卷参与填写</div>
      </div>
    </div>

    <div class="list-container">
      <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多问卷了"
        :immediate-check="false"
        @load="getList"
      >
        <div
          v-for="survey in surveyList"
          :key="getSurveyKey(survey)"
          class="survey-card"
        >
          <div class="survey-main">
            <div class="survey-title">
              {{ survey.surveyTitle || '未命名问卷' }}
            </div>
            <div v-if="survey.remark" class="survey-remark">
              {{ survey.remark }}
            </div>
            <div class="survey-time">
              <van-icon name="clock-o" />
              <span>{{ formatSurveyTime(survey) }}</span>
            </div>
          </div>
          <van-button
            round
            size="small"
            type="info"
            class="participate-btn"
            @click="handleParticipate(survey)"
          >
            参与
          </van-button>
        </div>
      </van-list>

      <van-empty
        v-if="!loading && finished && surveyList.length === 0"
        description="暂无进行中的问卷"
      />
    </div>

    <van-dialog
      v-model="showComingSoon"
      title="提示"
      message="本期问卷已结束，感谢您的参与，更多活动敬请期待。"
      confirm-button-text="我知道了"
      @open="autoCloseDialog"
    />
  </div>
</template>

<script>
import { Dialog } from 'vant'
import { getSurveyList } from '../../api/points.js'

export default {
  components: {
    Dialog
  },
  data() {
    return {
      surveyList: [],
      loading: false,
      finished: false,
      pageNum: 1,
      pageSize: 20,
      loadedCount: 0,
      showComingSoon: false,
      timer: null,
      surveyOpened: false,
      surveyOpenedAt: 0
    }
  },
  methods: {
    onBack() {
      this.$router.replace('/home')
    },
    async getList() {
      if (this.loading || this.finished) return

      this.loading = true
      try {
        const res = await getSurveyList({
          pageNum: this.pageNum,
          pageSize: this.pageSize
        })

        if (!res || res.code !== 200) {
          throw new Error((res && res.msg) || '获取问卷失败')
        }

        const source = res.data && typeof res.data === 'object' ? res.data : res
        const rows = Array.isArray(source.rows) ? source.rows : []
        const total = Number(source.total)
        const availableRows = rows.filter((survey) =>
          this.isSurveyAvailable(survey)
        )

        this.surveyList = this.surveyList
          .concat(availableRows)
          .sort((left, right) => {
            const leftTime = this.parseSurveyTime(left.shelfTime) || 0
            const rightTime = this.parseSurveyTime(right.shelfTime) || 0
            return rightTime - leftTime
          })

        this.loadedCount += rows.length
        this.pageNum += 1
        this.finished = Number.isFinite(total)
          ? this.loadedCount >= total
          : rows.length < this.pageSize

        if (this.finished && this.surveyList.length === 0) {
          this.showComingSoon = true
        }
      } catch (error) {
        console.error('获取问卷失败', error)
        this.finished = true
        this.$toast.fail('问卷加载失败，请稍后重试')
      } finally {
        this.loading = false
      }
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
    formatSurveyTime(survey) {
      const start = this.formatDateTime(survey.shelfTime)
      const end = this.formatDateTime(survey.offShelfTime)

      if (start && end) return `${start} 至 ${end}`
      if (start) return `${start} 起`
      if (end) return `${end} 前`
      return '长期有效'
    },
    formatDateTime(value) {
      const timestamp = this.parseSurveyTime(value)
      if (timestamp === null) return ''

      const date = new Date(timestamp)
      const pad = (number) => String(number).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
      )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
      )}`
    },
    getSurveyKey(survey) {
      return survey.surveyId || survey.id || survey.surveyLink
    },
    autoCloseDialog() {
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.showComingSoon = false
      }, 5000)
    },
    handleParticipate(survey) {
      const surveyLink = String((survey && survey.surveyLink) || '').trim()
      if (!/^https?:\/\//i.test(surveyLink)) {
        this.$toast.fail('问卷链接无效，请稍后重试')
        return
      }

      this.surveyOpened = true
      this.surveyOpenedAt = Date.now()
      const lanxin = window.lx

      if (lanxin && lanxin.ui && typeof lanxin.ui.openView === 'function') {
        try {
          const openResult = lanxin.ui.openView({
            mode: 'webview',
            navigationBarBackgroundColor: '#1989fa',
            navigationBarFrontStyle: 'white',
            url: encodeURI(surveyLink),
            useSplitScreen: false
          })

          if (openResult && typeof openResult.catch === 'function') {
            openResult.catch((error) => {
              console.error('打开问卷失败', error)
              this.surveyOpened = false
              this.$toast.fail('打开问卷失败，请稍后重试')
            })
          }
        } catch (error) {
          console.error('打开问卷失败', error)
          this.surveyOpened = false
          this.$toast.fail('打开问卷失败，请稍后重试')
        }
        return
      }

      if (/Lanxin/i.test(window.navigator.userAgent)) {
        this.surveyOpened = false
        this.$toast.fail('蓝信组件加载失败，请重新进入后再试')
        return
      }

      const link = document.createElement('a')
      link.href = surveyLink
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.click()
    },
    handleSurveyResume() {
      if (!this.surveyOpened || document.hidden) return
      if (Date.now() - this.surveyOpenedAt < 500) return

      this.surveyOpened = false
      this.$router.replace('/home')
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    window.addEventListener('focus', this.handleSurveyResume)
    document.addEventListener('visibilitychange', this.handleSurveyResume)
  },
  beforeDestroy() {
    if (this.timer) clearTimeout(this.timer)
    window.removeEventListener('focus', this.handleSurveyResume)
    document.removeEventListener('visibilitychange', this.handleSurveyResume)
  }
}
</script>

<style scoped lang="less">
.questionnaire-page {
  min-height: 100vh;
  background: #f7f8fa;
}

.custom-nav {
  background: #bde9ff !important;
}

.page-banner {
  display: flex;
  align-items: center;
  padding: 18px 20px;
  background: #bde9ff;
}

.banner-icon {
  width: 48px;
  height: 48px;
  margin-right: 12px;
  border-radius: 50%;
  background: #ffebec;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-title {
  margin-bottom: 4px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.banner-desc {
  font-size: 13px;
  color: #666;
}

.list-container {
  padding: 16px;
}

.survey-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.survey-main {
  flex: 1;
  min-width: 0;
  padding-right: 14px;
}

.survey-title {
  margin-bottom: 7px;
  font-size: 16px;
  line-height: 1.4;
  font-weight: bold;
  color: #333;
  word-break: break-word;
}

.survey-remark {
  margin-bottom: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: #666;
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.survey-time {
  display: flex;
  align-items: center;
  min-width: 0;
  white-space: nowrap;
  font-size: clamp(8px, 2.7vw, 11px);
  line-height: 1.5;
  color: #999;
}

.survey-time span {
  min-width: 0;
  white-space: nowrap;
}

.survey-time .van-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 4px;
  font-size: 12px;
  line-height: 1;
}

.participate-btn {
  flex-shrink: 0;
  min-width: 58px;
}
</style>
