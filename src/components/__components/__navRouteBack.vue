<template>
  <div class="__navRouteBack">
    <span
      class="navRouteBack_left"
      @click="leftClick"
    >
      <svg-icon
        v-show="showReturnBack"
        class="svgIcon"
        :type="leftIcon"
      />
    </span>
    <span class="navRouteBack_center">{{ headerTitleName }}</span>
    <span
      class="navRouteBack_right"
      @click="rightIconClick"
    >
      <svg-icon
        v-if="headerTitleRight"
        class="svgIcon"
        :type="headerTitleRight"
      />
    </span>
  </div>
</template>
<script>
  import svgIcon from './__svgIcon.vue';

  export default {
    components: {
      svgIcon
    },
    props: {
      showReturnBack: {
        type: Boolean,
        default: () => true
      },
      headerTitleName: {
        type: String,
        required: true,
        default: () => '列表'
      },
      headerTitleRight: {
        type: String,
        default: () => 'iconzhaohuguanlis'
      },
      leftIcon: {
        type: String,
        default: () => 'thanatosbj_left1'
      },
      leftClick: {
        type: Function,
        default: () => {}
      }
    },
    methods: {
      returnBack() {
        this.$router.go(-1);
      },
      rightIconClick() {
        this.$store.state.rightIconClick();
      }
    }
  };
</script>
<style lang="less" scoped>
.__navRouteBack {
  // height: 44px;
  // box-shadow: 0.2px 0.2px 0.2px rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid #f0f0f0;
  background-color: white;
  // padding: 0.125rem 0.9375rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  // span {
  //   display: flex;
  //   align-items: center;
  // }
   .navRouteBack_left {

   }
  .navRouteBack_center {
    font-size: 1rem;
    letter-spacing: 0.4px;
  }
}
</style>
