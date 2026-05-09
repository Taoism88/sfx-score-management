<template>
  <svg
    class="sketch-icon svgfont"
    aria-hidden="true"
    @click="svgIconClick"
  >
    <use :xlink:href="xlinkHref" />
  </svg>
</template>

<script>
  export default {
    name: 'SketchIcon',
    props: {
      type: {
        type: String,
        required: true
      }
    },
    computed: {
      xlinkHref() {
        return `#${this.type}`;
      }
    },
    methods: {
      svgIconClick() {
        this.$emit('svg-icon-click');
      }
    }
  };
</script>

<style scoped lang="less">
.sketch-icon {
    width: 1.5rem;
    height: 1.5rem;
    fill: currentColor;
    overflow: hidden;
}
</style>
