<template>
  <div class="operation-management">
    <div class="content">
      <img
        src="../../../../assets/images/telApplication.png"
        alt="固话申请分割线"
        class="title-divider"
      />
      <div class="item item-with-background">
        <div class="item-content">
          <div class="left-stats">
            <div>已完成申请</div>
            <div>
              <span class="highlight">{{
                stats["固话申请"]?.completed || 0
              }}</span
              >个
            </div>
          </div>
          <div class="center-stats">
            <span class="number">{{ stats["固话申请"]?.total || 0 }}</span>
            <span class="label">个固话</span>
          </div>
          <div class="right-stats">
            <div>未完成申请</div>
            <div>
              <span class="highlight">{{
                stats["固话申请"]?.unfinished || 0
              }}</span
              >个
            </div>
          </div>
        </div>
      </div>
      <img
        src="../../../../assets/images/phoneNum.png"
        alt="移动号码分割线"
        class="title-divider"
      />
      <div class="item item-with-background-mobile">
        <div class="item-content">
          <div class="left-stats">
            <div>已完成申请</div>
            <div>
              <span class="highlight">{{
                stats["移动电话申请"]?.completed || 0
              }}</span
              >个
            </div>
          </div>
          <div class="center-stats">
            <span class="number">{{ stats["移动电话申请"]?.total || 0 }}</span>
            <span class="label">个移动号码</span>
          </div>
          <div class="right-stats">
            <div>未完成申请</div>
            <div>
              <span class="highlight">{{
                stats["移动电话申请"]?.unfinished || 0
              }}</span
              >个
            </div>
          </div>
        </div>
      </div>
      <img
        src="../../../../assets/images/charge.png"
        alt="充电桩分割线"
        class="title-divider"
      />
      <div class="item item-with-background-charge">
        <div class="item-content">
          <div class="left-stats">
            <span class="number">{{ stats["充电桩申请"]?.total || 0 }}</span>
            <span class="label">个充电桩</span>
          </div>
          <div class="right-block">
            <div class="top-stats">
              <div>
                已完成申请<span class="highlight">{{
                  stats["充电桩申请"]?.completed || 0
                }}</span
                >个
              </div>
            </div>
            <div class="bottom-stats">
              <div>
                未完成申请<span class="highlight">{{
                  stats["充电桩申请"]?.unfinished || 0
                }}</span
                >个
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        src="../../../../assets/images/rent.png"
        alt="公租房分割线"
        class="title-divider"
      />
      <div class="item-with-background-rent" id="rent-bg">
        <div class="item-content">
          <div class="left-stats">
            <span class="number">{{ stats["公租房申请"]?.total || 0 }}</span>
            <span class="label">套</span>
          </div>
          <div class="right-stats">
            <div>申请人数</div>
            <div>
              <span class="highlight">{{
                stats["公租房申请"]?.applicants || 0
              }}</span
              >人
            </div>
          </div>
          <div class="right-stats">
            <div>已住人数</div>
            <div>
              <span class="highlight">{{
                stats["公租房申请"]?.residents || 0
              }}</span
              >人
            </div>
          </div>
        </div>
      </div>
    </div>
    <img
      src="../../../../assets/images/QRlink.png"
      alt="二维码分割线"
      class="title-divider"
    />
    <div class="btn">
      <van-button
        color="linear-gradient(to right, #00B6FF,#007FFF)"
        size="small"
        @click="toQR"
        >点击查看</van-button
      >
    </div>
    <Popup v-model="showPop" :style="{ height: '100px', width: '100px' }"
      >1</Popup
    >
  </div>
</template>

<script>
import { Popup } from "vant";
import network from "../../../../utils/network.js";

export default {
  name: "itemExtral",
  components: { Popup },
  data() {
    return {
      showPop: false,
      stats: {},
    };
  },
  methods: {
    toQR() {
      this.showPop = true;
    },
    updateStats(item) {
      const { equipmentType, finishedCount, totalCount, unFinishedCount } =
        item;
      // 直接将设备类型作为键，更新 stats 对象
      this.$set(this.stats, equipmentType, {
        completed: finishedCount,
        total: totalCount,
        unfinished: unFinishedCount,
      });
    },
    getFormData() {
      network.get("/sh/shStatComplete/getShStatComplete", {}).then((res) => {
        if (res.code === 200) {
          res.data.forEach((item) => this.updateStats(item));
        }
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
  /* gap: 10px; */
  flex-grow: 1;
  justify-content: center;
}

.item {
  border-radius: 10px;
  padding: 10px;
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
  .right-block {
    flex: 2;
    width: 76px;
    display: flex;
    flex-direction: column;
  }
}
.top-stats {
  height: 47px;
}
.bottom-stats {
}

.title-divider {
  width: 100%;
  height: auto;
}

.left-stats,
.right-stats {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  font-size: 14px;
}

.left-stats {
  padding-right: 10px;
}

.right-stats {
  padding-left: 10px;
}

.center-stats {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0 10px;
  width: 80px;
  height: 80px;
}

.number {
  font-size: 24px;
  font-weight: bold;
  color: #00ccff;
}

.label {
  font-size: 12px;
}

.highlight {
  color: #00ccff;
  font-size: 18px;
  margin: 0 2px;
}
.btn {
  align-self: center;
  text-align: center;
  padding: 10px 0 30px 0;
}

.item-with-background .center-stats,
.item-with-background-mobile .center-stats,
.item-with-background-charge .center-stats {
  background-image: none;
}

.item-with-background {
  background-image: url("../../../../assets/images/telBg.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
}

.item-with-background-mobile {
  background-image: url("../../../../assets/images/phoneBg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.item-with-background-charge {
  background-image: url("../../../../assets/images/chargeBg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
#rent-bg {
  height: 73px !important;
  .item-content div {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 10px;
  }
}

.item-with-background-rent .left-stats {
  background-image: url("../../../../assets/images/rentBg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 73px;
  background-size: 50% 50%;
}

.item-with-background .item-content,
.item-with-background-mobile .item-content,
.item-with-background-charge .item-content,
.item-with-background-rent .item-content {
  position: relative;
  z-index: 1;
}

/* 其他样式保持不变 */
</style>
