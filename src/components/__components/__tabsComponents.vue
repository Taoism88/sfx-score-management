<template>
  <div class="menuNavigation">
    <div v-for="(item, index) in rootPathList" :key="index" class="menu_box" :to="{path: item.toPath}" @click="rootRouterClick(item, index)">
      <div class="icon">
        <svg-icon class="svgIcon" :class="[!item.rootActived ? 'defaultColor' : 'activeColor', 'svgIcon']" :type="item.rootActived ? item.rootIconActived : item.rootIcon" />
        <span :class="[!item.rootActived ? 'defaultColor' : 'activeColor']">{{ item.rootName }}</span>
      </div>
      <!-- 未读消息 -->
      <van-badge class="badge" v-if="item.rootName == '我的' && total != 0" :content="total" color="#1989fa"> </van-badge>
    </div>
  </div>
</template>
<script>
  import {mapState} from 'vuex'
  import svgIcon from './__svgIcon.vue'
  import network from '../../utils/network'

  export default {
    components: {
      svgIcon
    },
    watch: {},
    data() {
      return {
        total: 0
      }
    },
    computed: {
      ...mapState(['rootPathList'])
    },
    watch: {
      $route: {
        handler(val) {
          if (!val.fullPath.includes('secondRoute') && val.fullPath != '/') {
            this.rootPathList.forEach((a) => {
              a.rootActived = a.toPath === this.$route.params.pagesName
            })
            this.total = 0
            const a = JSON.parse(localStorage.getItem('lxInfo'))
            network.get(`/sh/approve/task/count`, {creatorCode: a.employeeNumber}).then((res) => {
              this.total = res
            })
          }
        },
        // 深度观察监听
        deep: true,
        immediate: true
      }
    },
    created() {},
    methods: {
      rootRouterClick(item, index) {
        this.$store.commit('changeRootPath', {rootPath: item.toPath, index})
      }
    },
    mounted() {},
    activated() {}
  }
</script>
<style lang="less" scoped>
  .menuNavigation {
    // position:absolute;
    // bottom:0px;
    width: 100%;
    // height: 90px;
    display: flex;
    align-items: center;
    background-color: white;
    justify-content: space-around;
    border-top: 1px solid #f0f0f0;
    box-shadow: 0px -4px 10px rgb(229, 229, 229);

    .defaultColor {
      color: #8e8e93;
      font-size: 1rem;
    }

    .activeColor {
      color: #457cbc;
      font-size: 1rem;
    }

    .menu_box {
      display: flex;
      align-items: flex-start;
      flex-direction: row;

      span {
        font-size: 0.8rem;
      }
    }

    .icon {
      display: flex;
      flex-direction: column;
      width: max-content;
      height: max-content;
    }
  }
</style>
