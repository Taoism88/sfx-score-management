<template>
  <div class="__contentComponents">
    <!-- <keep-alive> -->
    <component :is="whoFirstComponents" />
    <!-- </keep-alive> -->
  </div>
</template>
<script>
import components from '../../router/router.path'

export default {
  components: {},
  watch: {
    $route(to) {
      this.whoFirstComponents = components[to.params.pagesName].component
    }
  },
  data() {
    return {
      whoFirstComponents: components[this.$route.params.pagesName].component
    }
  }
}
</script>
<style lang="less" scoped>
.__contentComponents {
	min-height: 100%;
	// overflow: auto;
	background-color: #f2f3fa;
}
</style>
