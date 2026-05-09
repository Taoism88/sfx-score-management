<!-- Card.vue -->
<template>
  <div class="card">
    <div class="cardName">
      {{ title }}
    </div>
    <van-tag plain round type="primary" @click="routeTo(title)">去查看</van-tag>
  </div>
</template>

<script>
export default {
  name: 'Card',
  props: {
    title: {
      type: String,
      required: true,
    },
  },
  methods: {
    routeTo(param) {
      this.$emit('cardClick', param)
    },
  },
}
</script>

<style scoped lang="less">
.card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 16px;
  margin: 10px;
  transition: box-shadow 0.3s ease-in-out;
}

.cardName {
  font-size: 15px;
  font-weight: 600;
  margin: 6px;
  margin-left: 0;
}

.card:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
</style>
