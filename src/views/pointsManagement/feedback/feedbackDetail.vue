<template>
  <div class="feedback-detail">
    <van-nav-bar
      title="我的反馈"
      left-arrow
      @click-left="onBack"
      class="custom-nav"
    />

    <div class="list-wrap">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-list
          v-model="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <div v-for="item in list" :key="item.id" class="feedback-card">
            <div class="card-header">
              <span class="type-tag">{{ item.type }}</span>
              <div class="status-wrap">
                <span class="dot" :class="item.statusColor"></span>
                <span
                  class="status-text"
                  :style="{
                    color:
                      item.statusColor === 'green'
                        ? '#07c160'
                        : item.statusColor === 'orange'
                        ? '#faab0c'
                        : '#969799'
                  }"
                >
                  {{ item.statusText }}
                </span>
              </div>
            </div>

            <div class="card-body">
              <p class="content-text">{{ item.content }}</p>
              <div class="image-grid" v-if="item.images && item.images.length">
                <van-image
                  v-for="(img, idx) in item.images"
                  :key="idx"
                  width="80"
                  height="80"
                  fit="cover"
                  radius="8"
                  :src="img"
                  class="thumb-img"
                  @click="previewImg(item.images, idx)"
                />
              </div>
              <div class="time-text">{{ item.time }}</div>
            </div>

            <div class="reply-section" v-if="item.reply">
              <div class="reply-title">官方回复：</div>
              <div class="reply-content">{{ item.reply }}</div>
              <div class="reply-time">{{ item.replyTime }}</div>
            </div>
          </div>
        </van-list>
      </van-pull-refresh>
    </div>
  </div>
</template>

<script>
import { getFeedbacksList } from '../../../api/points.js'
import { ImagePreview } from 'vant'

export default {
  data() {
    return {
      list: [],
      loading: false,
      finished: false,
      refreshing: false,
      params: { auditStatus: '', title: '', pageNum: 1, pageSize: 10 }
    }
  },
  methods: {
    // 审核状态映射
    getStatusInfo(status) {
      const map = {
        0: { text: '待审核', color: 'orange' },
        1: { text: '通过', color: 'green' },
        2: { text: '驳回', color: 'red' },
        3: { text: '撤销', color: 'gray' }
      }
      return map[status] || { text: '未知', color: 'gray' }
    },

    onBack() {
      this.$router.back()
    },

    onLoad() {
      if (this.refreshing) {
        this.params.pageNum = 1
      }

      getFeedbacksList(this.params)
        .then((res) => {
          this.loading = false
          this.refreshing = false

          if (res.code === 200) {
            const rows = res.rows || []

            if (this.params.pageNum === 1) {
              this.list = []
            }

            const feedbackData = rows.map((record) => {
              const statusInfo = this.getStatusInfo(record.auditStatus)
              return {
                id: record.feedbackId,
                type: record.title,
                statusText: statusInfo.text,
                statusColor: statusInfo.color,
                content: record.content,
                // images: record.attachmentUrls.map(this.formatImageUrl),
                images: record.attachmentUrls,
                time: record.createTime,
                reply: record.auditOpinion,
                replyTime: record.auditTime
              }
            })
            console.log('feedbackData', feedbackData)
            this.list.push(...feedbackData)

            // 分页控制
            if (rows.length < this.params.pageSize) {
              this.finished = true
            } else {
              this.params.pageNum++
            }
          } else {
            this.finished = true
          }
        })
        .catch(() => {
          this.loading = false
          this.finished = true
        })
    },
    // 拼接图片路径
    formatImageUrl(path) {
      if (!path) return ''
      // if (path.startsWith('http')) return path
      const baseUrl = process.env.VUE_APP_FILE_API.replace(/\/$/, '') // 去掉末尾 /
      const cleanPath = path.replace(/^\/?/, '') // 去掉开头 /
      return `${baseUrl}/${cleanPath}`
    },
    onRefresh() {
      this.finished = false
      this.loading = true
      this.params.pageNum = 1
      this.onLoad()
    },

    previewImg(images, startPosition) {
      ImagePreview({ images, startPosition })
    }
  }
}
</script>

<style scoped lang="less">
.feedback-detail {
  min-height: 100vh;
  background-color: #f7f8fa;
}
.custom-nav {
  background: #bde9ff !important;
}
.list-wrap {
  padding: 12px;
}
.feedback-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.type-tag {
  font-size: 14px;
  font-weight: bold;
  color: #333;
}
.status-wrap {
  display: flex;
  align-items: center;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-right: 6px;
}
.dot.green {
  background-color: #07c160;
}
.dot.orange {
  background-color: #faab0c;
}
.dot.red {
  background-color: #ee0a24;
}
.dot.gray {
  background-color: #969799;
}
.status-text {
  font-size: 13px;
  font-weight: 500;
}
.content-text {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 10px;
}
.image-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.time-text {
  font-size: 12px;
  color: #999;
}
.reply-section {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-top: 16px;
  position: relative;
}
.reply-title {
  font-size: 13px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}
.reply-content {
  font-size: 13px;
  color: #666;
  line-height: 1.4;
}
.reply-time {
  font-size: 11px;
  color: #bbb;
  margin-top: 6px;
  text-align: right;
}
</style>
