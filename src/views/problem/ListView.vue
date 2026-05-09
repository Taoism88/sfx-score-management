<template>
  <pull-refresh-list :key="type" ></pull-refresh-list>
</template>

<script>
import PullRefreshList from "@/components/tab/PullRefreshList";
import Cookies from "js-cookie";

export default {
  name: "ListView",
  components: {
    PullRefreshList
  },
  data() {
    return {
      type: null
    }
  },
  created() {
    //获取路由参数 将参数传递组件
    this.type = this.$route.query.type

  }
}
</script>

<style scoped>

</style>