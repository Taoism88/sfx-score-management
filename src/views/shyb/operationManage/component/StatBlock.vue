<template>
  <div class="right-stats">
    <div>
      <span class="highlight">{{ count }}</span
      >个
    </div>
    <div>{{ title }}</div>
  </div>
</template>

<script>
export default {
  name: "StatBlock",

  props: {
    title: String,
    count: String,
  },
};
</script>

<style scoped>
.right-stats {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  font-size: 14px;
}
.highlight {
  color: #00ccff;
  font-size: 18px;
  margin: 0 2px;
}
</style>
