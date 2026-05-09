<template>
  <van-cell :name="name" :key="name" is-link class="bu_tab_cell" @click="goPage">
    <template #title>
      <div class="bu_cell_content">
        <van-icon name="todo-list-o" :size="25"></van-icon>
        <div class="bu_badge">
          <div class="bu_badge_title">
            {{ title }}
          </div>
        </div>
      </div>
    </template>

    <template #right-icon>
      <div class="right_badge_tips">
        <div v-if="showBadge && total > 0" class="bu_red_tips">
          {{ total >= 100 ? '99+' : total }}
        </div>
        <van-icon name="arrow" class="right_icon"></van-icon>
      </div>
    </template>
  </van-cell>
</template>

<script>
import { taskCount } from '@/api/Problem'
import { getCurrUser } from '@/utils'
import routeTo from '../../utils/routeTo'
import network from '../../utils/network'

export default {
  name: 'TabCell',
  props: {
    name: {
      type: String,
      require: true
    },
    title: {
      type: String,
      require: true
    },
    showBadge: {
      type: Boolean,
      default: false
    },
    path: {
      type: String,
      require: true
    }
  },
  data() {
    return {
      total: 0
    }
  },
  created() {
    if (this.showBadge) {
      this.fetchData().then((value) => {
        this.total = value
      })
    }
  },
  methods: {
    fetchData() {
      // return network.post(`/depart/approve/500189/count`, {})
      return network.post(`/depart/approve/${JSON.parse(localStorage.getItem("userDetail")).userName}/count`, {})
    },
    goPage() {
      routeTo({
        level: 'secondRoute',
        info: {
          pageName: this.path
        }
      })
      // this.$router.push({
      //   path: this.path,
      //   query: {
      //     title: this.title,
      //     type: this.name
      //   }
      // })
    }
  }
}
</script>

<style scoped lang="less">
.bu_tab_cell {
  text-align: left;
}

.bu_tab_cell:not(:first-child) {
  margin-top: 15px;
}

.bu_cell_content {
  display: flex;
  align-items: center;
}

.bu_badge {
  padding-left: 5px;
  padding-top: 5px;
  padding-bottom: 5px;
}

.bu_badge_title {
  padding-right: 5px;
}

.right_icon,
.right_badge_tips {
  display: flex;
  align-items: center;
}

.bu_red_tips {
  display: inline-block;
  box-sizing: border-box;
  min-width: 16px;
  padding: 0 3px;
  color: #fff;
  font-weight: 500;
  font-size: 12px;
  font-family: -apple-system-font, Helvetica Neue, Arial, sans-serif;
  line-height: 1.2;
  text-align: center;
  background-color: #ee0a24;
  border: 1px solid #fff;
  border-radius: 999px;
}
</style>
