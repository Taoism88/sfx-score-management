<template>
  <div class="navbar" style="">
    <van-nav-bar
        @click-left="goBack"
    >
      <template #left>
        <van-icon color="#FFF" name="arrow-left" size="18"/>
        <span style="color: #FFFFFF">返回</span>
      </template>
      <template #title>
        <span style="color: #FFFFFF">{{ navTitle }}</span>
      </template>
      <template #right>
        <van-icon v-if="showRight" color="#FFF" name="search" size="18" @click="goPage"/>
      </template>
    </van-nav-bar>
  </div>
</template>

<script>
export default {
  name: 'NavBar',
  props: {
    /* showRight: {
       type: Boolean,
       default: false
     },
     title: {
       type: String,
       require: true
     },*/
    backPath: {
      type: String,
      require: false
    }
  },
  data() {
    return {
      showRight: false,
      navTitle: ''
    }
  },
  created() {
    this.navTitle = this.$route.name
    this.showRight = this.$route.meta?.showRight
  },
  methods: {
    goBack() {
      if (this.$route.path === '/') {
        //lx.closeWindow();
      } else {
        this.$router.go(-1);//返回上一层

      }

    },
    goPage() {

      this.$router.push('/problem/search');
    }
  },
  watch: {
    $route: function (param) {

      console.log(param)

      this.navTitle = this.$route.query.title || this.$route.name
      this.showRight = this.$route.meta?.showRight
    }
  }
}
</script>
<style lang="less" scoped>
.navbar {
  ::v-deep .van-nav-bar {
    background-color: #457CBC;
  }
}
</style>