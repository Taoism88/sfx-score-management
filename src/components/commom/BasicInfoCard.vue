<!--  -->
<template>
	<div class="basicInfoCard">
		<div class="case_info" v-for="item in basicInfoData">{{ item.key }}: {{ item.value }}</div>
	</div>
</template>

<script>
//这里可以导入其他文件（比如：组件，工具js，第三方插件js，json文件，图片文件等等）
//例如：import 《组件名称》 from '《组件路径》';

export default {
	name: "basicInfoCard",
	//import引入的组件需要注入到对象中才能使用
	components: {},
	//父组件传入子组件数据
	props: {
		basicInfoData: {
			type: Array,
			default: () => []
		}
	}
}
</script>

<style scoped lang='less'>
/* 使用$符号可以标识一个变量;@import url(); 引入公共css类 */
.case_info {
	margin-left: 8px;
	color: rgb(179, 179, 179);
	font-size: 14px;
	line-height: 21px;
	text-align: left;
}
</style>