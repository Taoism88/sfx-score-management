<template>
  <div class="feedback-detail">
    <van-nav-bar
      title="我的反馈"
      left-arrow
      @click-left="onBack"
      fixed
      placeholder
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
                    color: item.statusColor === 'green' ? '#07c160' : '#faab0c'
                  }"
                >
                  {{ item.status }}
                </span>
              </div>
            </div>

            <div class="card-body">
              <p class="content-text">{{ item.content }}</p>
              <div class="image-grid" v-if="item.images.length">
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
import { ImagePreview } from 'vant'

export default {
  data() {
    return {
      list: [],
      loading: false,
      finished: false,
      refreshing: false
    }
  },
  methods: {
    onBack() {
      this.$router.back()
    },
    onLoad() {
      // 模拟异步加载数据
      setTimeout(() => {
        if (this.refreshing) {
          this.list = []
          this.refreshing = false
        }

        const mockData = [
          {
            id: 1,
            type: '功能建议',
            status: '已采纳',
            statusColor: 'green',
            content: '建议在积分商城增加更多实物礼品兑换，现在的虚拟券有点多。',
            images: ['https://img01.yzcdn.cn/vant/apple-1.jpg'],
            time: '2026-03-02 14:20',
            reply:
              '感谢您的建议！我们已对接供应链，预计下个月会有一批实物礼品上架。',
            replyTime: '2026-03-03 10:00'
          },
          {
            id: 2,
            type: '界面展示',
            status: '处理中',
            statusColor: 'orange',
            content: '积分明细页面的字体太小了，看不清，建议调大一点。',
            images: [],
            time: '2026-03-01 09:15',
            reply: null
          }
        ]

        this.list.push(...mockData)
        this.loading = false
        this.finished = true
      }, 1000)
    },
    onRefresh() {
      this.finished = false
      this.loading = true
      this.onLoad()
    },
    previewImg(images, startPosition) {
      ImagePreview({
        images,
        startPosition
      })
    }
  }
}
</script>

<style scoped lang="less">
.feedback-detail {
  min-height: 100vh;
  background-color: #f7f8fa;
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
.reply-section::before {
  content: '';
  position: absolute;
  top: -10px;
  left: 20px;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 10px solid #f9fafb;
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
