<template>
  <div class="zfbz_home">
    <div class="info">
      <p class="tittle">上海航空工业（集团）有限公司</p>
      <p class="tittle">青年人才租房补助工作方案</p>
      <div class="blank"></div>
      <br />
      <b class="article">1 范围</b>
      <div style="margin-left: 8px">
        <p class="article">本方案适用于上海航空工业（集团）有限公司（以下简称上航公司）青年人才租房补助的管理工作。</p>
        <p class="article">本方案适用于上航公司在岗在编职工。</p>
      </div>
      <br />
      <b class="article">2 引用文件</b>
      <div style="margin-left: 8px">
        <p class="article">
          下列文件对于本文件的应用是必不可少的。凡是注日期或（和）版次的引用文件，仅注日期或（和）版次的版本适用于本文件。凡是不注日期或（和）版次的引用文件，其最新版本（包拓所有的修改单）适用于本文件。
        </p>
        <p class="article">MR1488B 上航公司员工工薪酬福利实施细则（2022版）</p>
      </div>
      <br />
      <b class="article">3 补助范围和标准</b>
      <div style="margin-left: 8px">
        <p class="article">3.1 补助人员范围</p>
        <div style="margin-left: 8px">
          <p class="article">同时符合以下条件的员工可享受相应的租房补助：</p>
        </div>
        <div style="margin-left: 8px">
          <p class="article">a）35周岁（含）以下；</p>
          <p class="article">b）大学本科（含）以上学历；</p>
          <p class="article">c）参加高考时为非上海生源；</p>
          <p class="article">d）本人名下或夫妻双方名下在沪无房产。</p>
        </div>
        <p class="article">3.2 补助的享受期限</p>
        <div style="margin-left: 8px">
          <p class="article">员工享受各类青年人才租房补助的期限为3年，自入职之日起算。</p>
        </div>
        <p class="article">3.3 补助的标准</p>
        <div style="margin-left: 8px">
          <p class="article">按照申请每人每月1500元的标准享受青年人才租房补助。</p>
        </div>
      </div>
      <br />
      <b class="article"> 4 补助的审批与发放</b>
      <div style="margin-left: 8px">
        <p class="article">4.1 审批程序</p>
        <div style="margin-left: 8px">
          <p class="article">a） 由各部门符合条件的员工填报《青年人才租房补助审批表》，经部门负责人审核后交人力资源部；</p>
          <p class="article">b） 人力资源部审核条件后发放。</p>
        </div>
        <p class="article">4.2 补助发放</p>
        <div style="margin-left: 8px">
          <p class="article">a）经审批通过的青年员工，自审批通过的次月起，人力资源部统一造册发放补助；</p>
          <p class="article">b）各部门需按季度对符合条件员工进行复核，经部门领导审批后提交人力资源部。</p>
        </div>
        <p class="article">4.3 补助终止</p>
        <div style="margin-left: 8px">
          <p class="article">获得补助的员工在补助期限内出现不满足本工作方案第三条的任何一项条件时，员工本人应主动向人力资源部说明情况，人力资源部经核实后，通知相关部门停止该员工的相关待遇。</p>
        </div>
        <p class="article">4.4 特别规定</p>
        <div style="margin-left: 8px">
          <p class="article">a） 若发现相关人员申报及申请退出时发现弄虚作假、虚报瞒报的情况，除自动停止补助待遇并退还自审批通过之日起的所有补助外，还将视情节轻重给予其相应的纪律处分。</p>
          <p class="article">b） 对于已享受公司内部福利租房待遇且由公司承担部分租房成本的，若成本高于本制度规定的补贴标准则不再另发补贴，若成本低于本制度规定的补贴标准的则补足差额部分。</p>
        </div>
      </div>

      <br />
      <b class="article">5 附则</b>
      <div style="margin-left: 8px">
        <p class="article">5.1 本方案由人力资源部负责解释。</p>
        <p class="article">5.2 本方案自发布之日起执行。</p>
        <p class="article">5.3 本方案有附录A-B。附件是本方案的组成部分</p>
      </div>
    </div>
    <div>
      <van-button class="applyButton" color="#457CBC" @click="rightMenu">立即申请</van-button>
    </div>
  </div>
</template>

<script>
  import TabCell from '@/components/tab/TabCell'
  import routeTo from '../../../utils/routeTo'

  export default {
    name: 'Home',
    components: {
      TabCell
    },
    data() {
      return {
        isShow: true,
        xzEnable: false,
        xzUrl: ''
      }
    },
    created() {},
    mounted() {},
    methods: {
      rightMenu() {
        this.$router.push('/zfbzApply')
      }
    }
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
    padding: 16px;
    color: rgb(78, 78, 78);
    border-radius: 5px;
    box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    background-color: white;

    .tittle {
      /* 上海航空工业（集团）有限公司 青年人才租房补助工作方案 */
      color: rgb(69, 124, 188);
      font-family: Microsoft YaHei;
      font-size: 18px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0px;
      text-align: center;
      size: 18px;
      font-weight: bold;
    }

    .blank {
      height: 16px;
    }

    .article {
      margin-top: 8px;
    }
  }

  .applyButton {
    /* 移动/按钮/一级按钮 */
    // position:fixed;
    border-radius: 5px;
    bottom: 0;
    width: 60%;
    display: block;
    margin: auto;
    margin-bottom: 16px;
    left: 0;
    right: 0;
  }
</style>
