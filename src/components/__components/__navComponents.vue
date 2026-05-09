<template>
  <div id="__navComponents" class="__navComponents">
    <navRouteBack v-show="isShowHeader" class="__navHeader" :header-title-name="headerTitleName"
      :header-title-right="headerTitleRight" :show-return-back="showReturnBack" :left-click="leftClick" />
    <div class="__content">
      <RouterView />
    </div>
    <tabsComponents v-show="isShowTabs" class="__tabs" />
  </div>
</template>
<script>
import components from '../../router/router.path'
import tabsComponents from './__tabsComponents.vue'
import navRouteBack from './__navRouteBack.vue'
import routeTo from '../../utils/routeTo'

export default {
  components: {
    tabsComponents,
    navRouteBack
  },
  data() {
    return {
      headerTitleName: '',
      headerTitleRight: '',
      showReturnBack: true,
      isShowTabs: true,
      isShowHeader: false,
      contentStyle: {
        height: '100%',
        marginTop: '0px',
        marginBottom: '0px'
      }
    }
  },
  watch: {
    $route(to) {
      if (this.$route.fullPath === '/') {
        routeTo({
          level: 'firstRoute',
          info: {
            pagesName: 'home'
          }
        })
      }
      this.headerTitleName =
        components[to.params.pagesName].headerTitleName || 'demo'
      this.headerTitleRight =
        components[to.params.pagesName].headerTitleRight || ''
      if (to.path.includes('secondRoute')) {
        this.isShowTabs = false
        this.isShowHeader = false
        this.showReturnBack = false
      } else {
        this.isShowTabs = true
        this.isShowHeader = false
        this.showReturnBack = false
      }
    }
  },
  methods: {
    GetQueryString(name) {
      const reg = new RegExp(`(^|&)${name}=([^&]*)(&|$)`)
      const r = window.location.search.substr(1).match(reg)
      if (r != null) return unescape(r[2])
      return null
    },
    leftClick() {
      this.$router.go(-1)
    }
  },
  mounted() {
    this.headerTitleName =
      components[this.$route.params.pagesName].headerTitleName || ''
    this.headerTitleRight =
      components[this.$route.params.pagesName].headerTitleRight || ''
    if (this.$route.fullPath.includes('secondRoute')) {
      this.isShowTabs = false
      this.isShowHeader = false
      this.showReturnBack = false
    } else {
      this.isShowRouteBack = false
      this.isShowHeader = false
      this.isShowTabs = true
    }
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
