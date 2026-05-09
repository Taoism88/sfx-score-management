<template>
  <div class="info">
    <p class="tittle" v-show="showTitle">使用正版软件承诺书</p>
    <div class="blank" v-show="showTitle"></div>
    <br />
    <b class="article"
      >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;根据《中华人民共和国著作权法》
      、《计算机软件保护条例》及公司软件正版化工作相关规定，为确保使用软件的合法性和安全性，营造使用正版软件的良好氛围，本人郑重做出如下承诺：</b
    >
    <br />
    <div style="margin-left: 8px">
      <div style="margin-left: 8px">
        <p class="article">1、不私自在公司办公用计算机设备中安装软件；</p>
        <p class="article">2、不私自升级或改动公司办公用计算机设备中已安装的正版软件；</p>
        <p class="article">3、因工作需要，确需安装、升级软件的，应联系信息化中心，由其统一组织安装、升级；</p>
        <p class="article">4、不私自将公司办公用计算机设备中已安装的正版软件复制或迁移至公司资产以外的计算机设备中使用。</p>
      </div>
    </div>
    <br />
    <b class="article" style="color: red">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;若有违反以上任何承诺， 在公司软件正版化检查、信息安全风险、版权侵权违法等方面造成的一切后果，均由本人负责。</b>
  </div>
</template>

<script>
  export default {
    name: 'Home',
    components: {},
    data() {
      return {}
    },
    props: {
      showTitle: Boolean,
      default: () => true
    },
    created() {},
    mounted() {},
    methods: {}
  }
</script>

<style lang="less" scoped>
  .zfbz_home {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow-y: auto;
  }

  .info {
    margin: 8px;
    font-size: 14px;
    padding: 8px;
    color: rgb(78, 78, 78);
    border-radius: 5px;
    // box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    background-color: white;

    .tittle {
      /* 上海航空工业（集团）有限公司 青年人才租房补助工作方案 */
      color: rgb(69, 124, 188);
      font-family: Microsoft YaHei;
      font-size: 20px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0px;
      text-align: center;
      font-weight: bold;
    }

    .blank {
      height: 16px;
    }

    .article {
      margin-top: 8px;
    }
  }
</style>
