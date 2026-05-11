<template>
  <div class="feedback-home">
    <van-nav-bar
      title="意见反馈"
      left-arrow
      @click-left="onBack"
      class="custom-nav"
    >
      <template #right>
        <span class="nav-link" @click="toMyFeedback">我的反馈</span>
      </template>
    </van-nav-bar>
    <van-sticky>
      <van-notice-bar
        left-icon="volume-o"
        text="如遇商飞行使用异常、故障报错等紧急问题，建议前往67400"
      />
    </van-sticky>
    <div class="container">
      <div class="card">
        <div class="section-title">选择您建议优化的场景</div>
        <van-grid :column-num="3" :gutter="10" :border="false">
          <van-grid-item
            v-for="item in scenes"
            :key="item.id"
            @click="activeScene = item.id"
          >
            <div :class="['scene-item', { active: activeScene === item.id }]">
              <van-icon
                :name="item.icon"
                size="28"
                :color="activeScene === item.id ? '#1989fa' : '#323233'"
              />
              <span class="scene-label">{{ item.text }}</span>
              <van-icon
                v-if="activeScene === item.id"
                name="success"
                class="checked-icon"
              />
            </div>
          </van-grid-item>
        </van-grid>
      </div>
      <div class="card">
        <div class="section-title">
          请详细描述您的问题或建议，我们将不断改进
        </div>
        <div class="input-card">
          <van-field
            required=""
            v-model="message"
            rows="4"
            autosize
            type="textarea"
            maxlength="200"
            placeholder=""
            show-word-limit
            class="custom-field"
          />
          <div class="uploader-wrap">
            <van-uploader
              v-model="fileList"
              multiple
              :max-count="3"
              upload-text="上传图片"
            />
          </div>
        </div>
      </div>

      <div class="footer-btn">
        <van-button round block type="info" color="#024ea2" @click="onSubmit"
          >提交</van-button
        >
      </div>
    </div>

    <van-dialog
      v-model="showSuccess"
      :show-confirm-button="false"
      class="success-dialog"
    >
      <div class="dialog-content">
        <van-icon name="checked" color="#07c160" size="64" />
        <div class="dialog-title">反馈提交成功</div>
        <div class="dialog-desc">感谢您的反馈，我们会认真处理</div>
        <van-button
          round
          type="info"
          color="#4A90E2"
          class="dialog-btn"
          @click="toMyFeedback"
          >查看详情</van-button
        >
      </div>
    </van-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeScene: 1,
      message: '',
      fileList: [],
      showSuccess: false,
      scenes: [
        { id: 1, text: '账号与登录', icon: 'manager-o' },
        { id: 2, text: '“消息”页', icon: 'chat-o' },
        { id: 3, text: '“通讯录”页', icon: 'notes-o' },
        { id: 4, text: '工作台', icon: 'info-o' },
        { id: 5, text: '“我的”页', icon: 'user-o' },
        { id: 6, text: '其他问题', icon: 'ellipsis' }
      ]
    }
  },
  methods: {
    onBack() {
      this.$router.back()
    },
    toMyFeedback() {
      this.showSuccess = false
      this.$router.push('/feedback-detail')
    },
    onSubmit() {
      if (!this.message.trim()) {
        this.$toast('请输入反馈内容')
        return
      }
      // 模拟提交接口
      this.$toast.loading({ message: '提交中...', forbidClick: true })
      setTimeout(() => {
        this.$toast.clear()
        this.showSuccess = true
      }, 1000)
    }
  }
}
</script>

<style scoped lang="less">
.feedback-home {
  min-height: 100vh;
  background-color: #f7f8fa;
}
.custom-nav {
  background: #bde9ff !important;
}
.nav-link {
  font-size: 14px;
  color: #333;
}

.container {
  padding: 16px;
}
.card {
  background: #fff;
  border-radius: 12px;
  padding: 10px;
  margin-bottom: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  position: relative;
  z-index: 1;
}
.section-title {
  font-size: 15px;
  font-weight: bold;
  margin: 10px 12px;
  color: #333;
}

.scene-item {
  width: 100%;
  height: 80px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  border: 1px solid transparent;
}
.scene-item.active {
  border-color: #1989fa;
  background: #ebf5ff;
}
.scene-label {
  margin-top: 8px;
  font-size: 13px;
  color: #333;
}
.checked-icon {
  position: absolute;
  top: 0;
  right: 0;
  background: #1989fa;
  color: #fff;
  border-radius: 0 8px 0 8px;
  font-size: 12px;
  padding: 2px;
}

.input-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
}
.custom-field {
  padding: 16px;
}
.uploader-wrap {
  padding: 16px;
}

.footer-btn {
  margin-top: 40px;
  padding: 0 20px;
}

/* 成功弹窗样式 */
.success-dialog {
  width: 80%;
  border-radius: 16px;
  text-align: center;
}
.dialog-content {
  padding: 30px 20px;
}
.dialog-title {
  font-size: 18px;
  font-weight: bold;
  margin: 16px 0 8px;
}
.dialog-desc {
  font-size: 14px;
  color: #999;
  margin-bottom: 24px;
}
.dialog-btn {
  width: 100%;
  height: 40px;
}
</style>
