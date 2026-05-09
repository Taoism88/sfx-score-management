<template>
  <div class="info">
    <p class="tittle" v-show="showTitle">承诺书</p>
    <div class="blank" v-show="showTitle"></div>
    <br />
    <b class="article">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;本人自愿郑重承诺如下：</b>
    <br />
    <div style="margin-left: 8px">
      <div style="margin-left: 8px">
        <p class="article">1.认真学习贯彻习近平新时代中国特色社会主义思想和党的二十大精神，不断用先进理论武装头脑，持续增强“四个意识”、坚定“四个自信”、做到“两个维护”。</p>
        <p class="article">2.严以修身，坚定理想信念，提升道德境界，追求高尚情操，自觉远离低级趣味，自觉抵制歪风邪气。</p>
        <p class="article">3.严于律己，心存敬畏，慎独慎微，勤于自省，遵守党纪国法。</p>
        <p class="article">4.严守纪律，自觉维护清清爽爽、干干净净的社交圈、生活圈、休闲圈。</p>
        <p class="article">5.严肃作风，自觉培养健康向上的生活情趣，自觉抵制拜金主义、享乐主义和奢靡之风，讲操守、重品行。</p>
        <p class="article">6.本人将始终以典型案例为鉴，警钟长鸣、高度警觉，充分认识贪腐的危害性，充分认识营造良好环境的重要性，充分认识打造“廉洁商飞”的紧迫性。</p>
        <p class="article">7.本人将珍惜时代、珍惜事业、珍惜家庭、珍惜人生，始终如一地将廉洁作为最大的底气、将作风视为最好的口碑。</p>
        <p class="article">8.本人将勇于担当责任，主动自觉守纪，广泛接受监督，为公司奋斗目标努力拼搏。</p>
      </div>
    </div>
    <br />
    <!-- <b class="article" style="color: red">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;若有违反以上任何承诺， 在公司软件正版化检查、信息安全风险、版权侵权违法等方面造成的一切后果，均由本人负责。</b> -->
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
