<template>
  <div class="operation-management">
    <div class="content">
      <img
        src="../../../../assets/images/CMOS.png"
        alt="cmos"
        class="title-divider"
      />
      <div class="item item-with-background">
        <van-empty description="暂无数据" />
        <!-- <div class="item-content">暂无数据</div> -->
      </div>
      <img
        src="../../../../assets/images/67400.png"
        alt="67400"
        class="title-divider"
      />
      <div class="item item-with-background-67400">
        <div class="item-content item-content-zj">
          <div class="stat-blocks">
            <StatBlock title="所有" :count="zjStats.total" />
            <StatBlock title="已完成" :count="zjStats.completed" />
            <StatBlock title="未完成" :count="zjStats.unfinished" />
          </div>
        </div>
        <div class="item-content item-content-lh">
          <div class="stat-blocks">
            <StatBlock title="所有" :count="lhStats.total" />
            <StatBlock title="已完成" :count="lhStats.completed" />
            <StatBlock title="未完成" :count="lhStats.unfinished" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Popup } from "vant";
import network from "../../../../utils/network.js";
import StatBlock from "@/views/shyb/operationManage/component/StatBlock.vue";

export default {
  name: "contentManage",
  components: { Popup, StatBlock },
  data() {
    return {
      showPop: false,
      stats: {},
    };
  },
  computed: {
    zjStats() {
      return {
        total: this.stats["张江物业相关"]?.total || "0",
        completed: this.stats["张江物业相关"]?.completed || "0",
        unfinished: this.stats["张江物业相关"]?.unfinished || "0",
      };
    },
    lhStats() {
      return {
        total: this.stats["龙华物业相关"]?.total || "0",
        completed: this.stats["龙华物业相关"]?.completed || "0",
        unfinished: this.stats["龙华物业相关"]?.unfinished || "0",
      };
    },
  },
  methods: {
    updateStats(item) {
      const { equipmentType, finishedCount, totalCount, unFinishedCount } =
        item;
      this.$set(this.stats, equipmentType, {
        completed: finishedCount,
        total: totalCount,
        unfinished: unFinishedCount,
      });
    },
    getFormData() {
      network
        .get("/sh/shStatComplete/getShStatComplete", {})
        .then((res) => {
          if (res.code === 200) {
            res.data.forEach((item) => this.updateStats(item));
          } else {
            console.error("请求失败", res.message);
          }
        })
        .catch((error) => {
          console.error("网络错误", error);
        });
    },
  },
  mounted() {
    this.getFormData();
  },
};
</script>

<style scoped lang="less">
.operation-management {
  color: white;
  display: flex;
  flex-direction: column;
}

.content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: center;
}

.item {
  border-radius: 10px;
  position: relative;
  min-height: 94px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.item-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.title-divider {
  width: 100%;
  height: auto;
}

.item-with-background,
.item-with-background-67400 {
  background-image: none;
}
.item-with-background-67400 {
  display: flex;
  flex-direction: column;
}
.stat-blocks {
  display: flex;
  justify-content: flex-end;
  width: 75%;
  margin-left: auto;
}

.item-content-lh {
  background-image: url("../../../../assets/images/67400-LH.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 60px;

  // margin: 20px 0;
}
.item-content-zj {
  background-image: url("../../../../assets/images/67400-ZJ.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 60px;
  margin: 20px 0;
}
</style>
