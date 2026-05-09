<template>
	<div class="__navHeader">
		<span class="navHeader_left" @click="returnBack">
			<svg-icon class="svgIcon" type="comacbj_left1" />
		</span>

		<span class="navHeader_center">{{ headerTitleName }}</span>
		<span class="navHeader_right" />
	</div>
</template>
<script>
import svgIcon from "./__svgIcon.vue"
// import routeTo from '../utils/routeTo';

export default {
	components: {
		svgIcon
	},
	props: {
		headerTitleName: {
			type: String,
			required: false,
			default: () => "..."
		}
	},
	methods: {
		returnBack() {
			this.$router.go(-1)
		}
	}
}
</script>
<style lang="less" scoped>
.__navHeader {
	position: sticky;
	top: 0;
	z-index: 2;
	height: 45px;
	// box-shadow: 0.2px 0.2px 0.2px rgba(0, 0, 0, 0.4);
	// border-bottom: 1px solid #f0f0f0;
	background-color: #4e74bb;
	// background-image: linear-gradient(#4E74BB, #f0f0f0);
	color: #f0f0f0;
	padding: 2px 15px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	span {
		display: flex;
		align-items: center;
	}
	.navHeader_left {
		width: 10%;
		font-size: 18px;
		justify-content: flex-start;
	}
	.navHeader_center {
		width: 100%;
		letter-spacing: 0.4px;
		justify-content: center;
		img {
			width: 35px;
			margin: 0 10px;
		}
	}
	.navHeader_right {
		width: 10%;
		justify-content: flex-end;

		i {
			font-size: 1.4rem;
		}
	}
}
</style>
