<template>
  <div id="__navComponents" class="__navComponents">
    <div class="__content">
      <RouterView />
    </div>
    <van-tabbar v-model="active" v-show="isShowTabs">
      <van-tabbar-item name="home" icon="wap-home-o" replace to="/home">主页</van-tabbar-item>
      <van-tabbar-item name="setting" icon="user-o" :badge="total" replace to="/myIndex">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>
<script>
  import network from '../../utils/network'
  export default {
    components: {},
    data() {
      return {
        isShowTabs: true,
        active: 'home',
        total: 0
      }
    },
    watch: {
      $route(to) {
        if (to.meta.showTab) {
          this.isShowTabs = true
        } else {
          this.isShowTabs = false
        }
      }
    },
    created() {},
    mounted() {
      this.total = 0
      const a = JSON.parse(sessionStorage.getItem('userDetail'))
      network.get(`/sh/approve/task/count`, {creatorCode: a.userName}).then((res) => {
        this.total = res
      })
    }
  }
</script>
<style lang="less" scoped>
  .__navComponents {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow-x: hidden;

    .__navHeader {
      height: 2.75rem;
    }

    .__content {
      flex: 1;
      overflow: scroll;
      width: 100%;
    }

    .__tabs {
      height: 4rem;
    }
  }
</style>
