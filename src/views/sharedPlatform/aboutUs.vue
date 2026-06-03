<template>
  <div class="about-page">
    <div class="logo-section">
      <img class="logo" src="@/assets/images/darkFeibao.png" alt="logo" />
      <div class="app-name">商飞行积分管理系统</div>
    </div>
    <van-field label="当前版本" value="1.0（已是最新版本）" readonly />
    <van-field
      label="历史版本"
      is-link
      readonly
      clickable
      @click="goToHistory"
    />
    <van-field label="主管单位/部门" value="上航公司/移动部" readonly />
    <van-field label="应用管理员" value="徐莉（332064）" readonly />
    <div class="copyright">版权所有：中国商用飞机有限责任公司</div>
  </div>
</template>

<script>
import { Field } from 'vant'

export default {
  name: 'VersionInfo',
  components: {
    [Field.name]: Field
  },
  methods: {
    goToHistory() {
      this.$router.push({ path: '/versionHistory' })
    }
  }
}
</script>

<style scoped lang="less">
.about-page {
  padding: 20px;
  min-height: 100vh;

  background: linear-gradient(to bottom, #bde9ff 0%, #bde9ff 30%, #f7f8fa 50%);
  box-sizing: border-box;

  .logo-section {
    text-align: center;
    margin: 50px auto;

    .logo {
      width: 64px;
      height: 64px;
      margin-bottom: 8px;
    }

    .app-name {
      font-size: 16px;
      font-weight: 600;
    }
  }

  .copyright {
    position: fixed;
    bottom: 20px;
    left: 0;
    width: 100%;
    text-align: center;
    color: #999;
    font-size: 12px;
  }
}
</style>
