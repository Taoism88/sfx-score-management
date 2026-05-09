<template>
  <div class="version-history">
    <h3 class="page-title">历史版本记录</h3>

    <div v-for="(item, index) in versionList" :key="index" class="version-card">
      <div class="version-header">
        <div class="version-label">版本 {{ item.version }}</div>
        <div class="version-date">更新时间：{{ item.date }}</div>
      </div>
      <div class="version-desc" v-html="item.description"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VersionHistory',
  data() {
    return {
      versionList: [
        {
          version: '1.0.0',
          date: '2026/05/14',
          description: '本次上线：积分管理查看等；'
        }
      ]
    }
  }
}
</script>

<style scoped lang="less">
.version-history {
  padding: 16px;
  background: linear-gradient(to bottom, #bde9ff 0%, #bde9ff 30%, #f7f8fa 50%);
  min-height: 100vh;
  box-sizing: border-box;

  .page-title {
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 16px;
  }

  .version-card {
    background-color: #fff;
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 16px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);

    .version-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      flex-direction: column;

      .version-label {
        margin: 3px 0;
        font-size: 16px;
        font-weight: 550;
      }

      .version-date {
        font-size: 12px;
        color: #999;
      }
    }

    .version-desc {
      font-size: 14px;
      color: #333;
      line-height: 1.6;
      white-space: pre-wrap;
    }
  }
}
</style>
