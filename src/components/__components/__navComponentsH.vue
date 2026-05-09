<comment>
# 组件注释
</comment>
<template>
  <div
    id="navComponentsH"
    class="navComponentsH"
  >
    <navRouteBack
      class="__navHeader"
      :header-title-name="title"
      left-icon="thanatosmenu"
      :left-click="()=>{
        menuShow = !menuShow
      }"
    />
    <div class="__menu">
      <transition name="slide-fade">
        <Sidebar
          v-if="menuShow"
          v-model="activeKey"
          class="sideBar"
          @change="onMenuChange"
        >
          <SidebarItem
            v-for="(item,index) in rootPathList"
            :key="index"
            :title="item.rootName"
          />
        </Sidebar>
      </transition>
      <div
        class="__content"
      >
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import { Sidebar, SidebarItem } from 'vant';
  import navRouteBack from './__navRouteBack.vue';
  import components from '../router/router.path';
  import routeTo from '../utils/routeTo';

  export default {
    name: 'NavComponentsH',
    components: {
      Sidebar,
      SidebarItem,
      navRouteBack
    },
    data() {
      return {
        activeKey: 0,
        menuShow: true,
        title: ''
      };
    },
    props: {},
    watch: {
      $route(to) {
        if (this.$route.fullPath === '/h') {
          routeTo({
            level: 'firstRoute',
            info: {
              pagesName: 'tab1',
            },
            basePath: '/h'
          });
        }
        this.title = components[to.params.pagesName].headerTitleName || '';
      }
    },
    methods: {
      onMenuChange(index) {
        this.$store.commit('changeRootPath', { rootPath: this.rootPathList[index].toPath, index, basePath: '/h' });
      },
      spin(id) {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const $wrapper = document.getElementById(id);
        let style = '';
        if (width >= height) { // 横屏
          style += `width:${width}px;`; // 注意旋转后的宽高切换
          style += `height:${height}px;`;
          style += '-webkit-transform: rotate(0); transform: rotate(0);';
          style += `-webkit-transform-origin: ${width / 2}px ${width / 2}px;`;
          style += `transform-origin: ${width / 2}px ${width / 2}px;`;
        } else { // 竖屏
          style += `width:${height}px;`;
          style += `height:${width}px;`;
          style += '-webkit-transform: rotate(90deg); transform: rotate(90deg);';
          // 注意旋转中点的处理
          style += `-webkit-transform-origin: ${width / 2}px ${width / 2}px;`;
          style += `transform-origin: ${width / 2}px ${width / 2}px;`;
        }
        $wrapper.style.cssText = style;
      }
    },
    computed: {
      ...mapState(['rootPathList'])
    },
    created() {
    },
    mounted() {
      this.title = components[this.$route.params.pagesName].headerTitleName || '';
      // this.spin('navComponentsH');
    },
    destroyed() {
    }
  };
</script>

<style lang="less" scoped>
.navComponentsH {
  height: 100%;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  .__navHeader {
    width: 100%;
    height: 2.75rem;
  }
  .__menu {
    display:flex;
    flex-wrap: nowrap;
    width: 100%;
    flex-grow: 1;

    .sideBar {
      background-color: #f7f8fa
    }
    .__content {
      flex-grow: 1;
    }
  }
}
.slide-fade-enter-active {
  transition: all .3s ease;
}
.slide-fade-leave-active {
  transition: all .3s ease;
}
.slide-fade-enter, .slide-fade-leave-to {
  transform: translateX(-10px);
  opacity: 0;
}
</style>
