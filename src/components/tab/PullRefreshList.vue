<template>
	<div>
		<van-skeleton title avatar :row="4" :loading="skeletonLoading">
			<van-pull-refresh v-model="refreshing" @refresh="onRefresh" v-if="list.length > 0" success-text="刷新成功">
				<van-list v-model="loading" :finished="finished" finished-text="没有更多了" :immediate-check="false" :offset="150" @load="onLoad">
					<template v-if="showCollo">
						<van-collapse v-model="activeName" accordion>
							<van-collapse-item
								:title="item.dept + '-' + item.name + '-' + item.reason"
								:name="index"
								lazy-render
								:id="'problem-item' + item.id"
								v-for="(item, index) in list"
								:key="item.id + '-' + index"
								class="problem-item"
							>
								<div class="problem_user" style="color: #000">
									<div class="left_user">
										<div class="avtar">
											<van-icon name="contact" size="25"></van-icon>
										</div>
										<div>
											<div class="info">{{ item.name }}</div>
											<div class="unit">{{ item.dept }}</div>
										</div>
									</div>
									<div class="time">
										<span>{{ formatDateTime(item.createTime) }}</span>
									</div>
								</div>
								<div class="problem_desc" style="color: #000" @click="goPage('/problem/detail/' + item.id + '/' + genUuid(), item, $event, 'problem-item' + item.id)">
									<div class="desc_item">
										<div class="desc_title">数据编号:</div>
										<div class="desc_val">{{ item.code }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">联系电话:</div>
										<div class="desc_val">{{ item.phone }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">所在城市:</div>
										<div class="desc_val">{{ item.workCity }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">政治面貌:</div>
										<div class="desc_val">{{ item.politicStatus }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">到达地点:</div>
										<div class="desc_val">{{ item.arrivePlace }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">途径地点:</div>
										<div class="desc_val">{{ item.viaPlace }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">离沪事由:</div>
										<div class="desc_val">
											<van-tag type="warning"> {{ item.reason }}</van-tag>
										</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">离沪事由补充:</div>
										<div class="desc_val">{{ item.reasonDetail }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">到达地点:</div>
										<div class="desc_val">{{ item.arrivePlace }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">计划离开时间:</div>
										<div class="desc_val">{{ item.planLeaveTime }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">出行方式:</div>
										<div class="desc_val">
											{{ item.leaveTrafficStatus }}
											<van-tag type="success"> {{ item.leaveTrafficInfo }}</van-tag>
										</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">计划返回时间:</div>
										<div class="desc_val">{{ item.planReturnTime }}</div>
									</div>
									<div class="desc_item">
										<div class="desc_title">返回方式:</div>
										<div class="desc_val">
											{{ item.returnTrafficStatus }}<van-tag type="success"> {{ item.returnTrafficInfo }}</van-tag>
										</div>
									</div>
								</div>
								<div class="list_btn" @click="goPage('/problem/detail/' + item.id + '/' + genUuid(), item, $event, 'problem-item' + item.id)">
									<van-cell is-link>
										<template #title>
											<span class="custom-title">{{ getStatus(item.approveStatus) }}</span>
										</template>
									</van-cell>
								</div>
								<div v-if="index !== list.length - 1" style="height: 10px; background: rgba(234, 232, 232, 0.5)"></div>
							</van-collapse-item>
						</van-collapse>
					</template>
					<template v-else>
						<div class="problem-item" :id="'problem-item' + item.id" v-for="(item, index) in list" :key="item.id + '-' + index">
							<div class="problem_user">
								<div class="left_user">
									<div class="avtar">
										<van-icon name="contact" size="25"></van-icon>
									</div>
									<div>
										<div class="info">{{ item.name }}</div>
										<div class="unit">{{ item.dept }}</div>
									</div>
								</div>
								<div class="time">
									<span>{{ formatDateTime(item.createTime) }}</span>
								</div>
							</div>
							<div class="problem_desc" @click="goPage('/problem/detail/' + item.id + '/' + genUuid(), item, $event, 'problem-item' + item.id)">
								<div class="desc_item">
									<div class="desc_title">数据编号:</div>
									<div class="desc_val">{{ item.code }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">联系电话:</div>
									<div class="desc_val">{{ item.phone }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">所在城市:</div>
									<div class="desc_val">{{ item.workCity }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">政治面貌:</div>
									<div class="desc_val">{{ item.politicStatus }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">到达地点:</div>
									<div class="desc_val">{{ item.arrivePlace }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">途径地点:</div>
									<div class="desc_val">{{ item.viaPlace }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">离沪事由:</div>
									<div class="desc_val">
										<van-tag type="warning"> {{ item.reason }}</van-tag>
									</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">离沪事由补充:</div>
									<div class="desc_val">{{ item.reasonDetail }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">到达地点:</div>
									<div class="desc_val">{{ item.arrivePlace }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">计划离开时间:</div>
									<div class="desc_val">{{ item.planLeaveTime }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">出行方式:</div>
									<div class="desc_val">
										{{ item.leaveTrafficStatus }}
										<van-tag type="success"> {{ item.leaveTrafficInfo }}</van-tag>
									</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">计划返回时间:</div>
									<div class="desc_val">{{ item.planReturnTime }}</div>
								</div>
								<div class="desc_item">
									<div class="desc_title">返回方式:</div>
									<div class="desc_val">
										{{ item.returnTrafficStatus }}<van-tag type="success"> {{ item.returnTrafficInfo }}</van-tag>
									</div>
								</div>
							</div>
							<div class="list_btn" @click="goPage('/problem/detail/' + item.id + '/' + genUuid(), item, $event, 'problem-item' + item.id)">
								<van-cell is-link>
									<template #title>
										<span class="custom-title">{{ getStatus(item.approveStatus) }}</span>
									</template>
								</van-cell>
							</div>
							<div v-if="index !== list.length - 1" style="height: 10px; background: rgba(234, 232, 232, 0.5)"></div>
						</div>
					</template>
				</van-list>
			</van-pull-refresh>
			<van-empty v-else description="暂无符合条件的记录">
				<template #image>
					<img alt="" :src="require('@/assets/images/empty-image-default.png')" />
				</template>
			</van-empty>
		</van-skeleton>
	</div>
</template>

<script>
import moment from "moment"
import { formatDate, formatMonthDay, genUuid } from "@/utils"
import network from "../../utils/network"
import routeTo from "../../utils/routeTo"

export default {
	name: "PullRefreshList",
	props: {
		name: {
			type: String,
			require: true
		},
		fixedButton: {
			type: Boolean,
			default: false
		}
	},
	data() {
		return {
			container: null,
			isGetData: false,
			refreshing: false,
			loading: false,
			finished: false,
			skeletonLoading: true,
			list: [],
			count: 0,
			queryParams: {
				pageNum: 1,
				pageSize: 10
			},
			systemTypeList: [],
			faultTypeList: [],
			accessToken: null,
			lxMediaUrl: "https://comac.e.lanxin.cn/cgi-bin/media/downfromserver",
			showCollo: false,
			activeName: "0"
		}
	},

	computed: {
		badge() {
			return this.list.length
		}
	},
	activated() {
		this.getData(true)
	},
	deactivated() {
		this.skeletonLoading = true
		this.isGetData = false
		this.list = []
		this.queryParams = {
			pageNum: 1,
			pageSize: 10
		}
	},
	created() {
		this.container = this.$refs.app
		let pageSize = parseInt(localStorage.getItem("pageSize"))
		let page = JSON.parse(localStorage.getItem("page"))
		if (pageSize && page) {
			this.queryParams.pageSize = pageSize
			this.historyView()
		} else {
			this.getData(true)
		}
	},
	mounted() {
		this.container = this.$refs.app
	},
	unmounted() {
		console.log("destroyed")
	},
	methods: {
		genUuid,
		formatDate,
		formatMonthDay,
		historyView() {
			let scrollTop = localStorage.getItem("scrollTop")
			let page = JSON.parse(localStorage.getItem("page"))
			this.fetchData().then((res) => {
				this.total = res.total
				this.list.push(...res.rows)
				//实际判断当前页码大于等于总页码 即可结束加载
				if (this.list.length >= this.total) {
					this.finished = true
				}
				this.queryParams = page
				this.loading = false
				this.isGetData = false
				this.skeletonLoading = false

				if (scrollTop) {
					this.$nextTick(() => {
						let classView = document.getElementById(localStorage.getItem("classView"))
						if (classView) {
							console.log("$nextTick scrollTop")
							console.log(classView)
							classView.scrollIntoView({
								behavior: "smooth",
								block: "center"
							})
							localStorage.removeItem("pageSize")
							localStorage.removeItem("scrollTop")
							localStorage.removeItem("page")
							localStorage.removeItem("classView")
							localStorage.removeItem("type")
						}
					})
				}
			})
			// .catch((reason) => {
			// 	Toast.fail({
			// 		duration: 1000,
			// 		forbidClick: true,
			// 		message: "未知错误，请退出尝试重新刷新"
			// 	})
			// 	this.loading = false
			// 	this.isGetData = false
			// 	this.skeletonLoading = false
			// })
		},
		onRefresh() {
			this.queryParams = {
				pageNum: 1,
				pageSize: 10
			}
			this.skeletonLoading = true
			this.loading = false
			this.finished = false
			this.onLoad()
		},
		onLoad() {
			if (this.refreshing) {
				this.list = []
				this.refreshing = false
			}
			this.getData()
		},
		getData(isInitialized) {
			if (isInitialized) {
				this.list = []
			}
			if (this.isGetData) {
				return
			}
			this.isGetData = true
			this.fetchData().then((res) => {
				if ([200, 0].includes(res.code)) {
					this.total = res.total
					this.list.push(...res.rows)
					//实际判断当前页码大于等于总页码 即可结束加载
					if (this.list.length >= this.total) {
						this.finished = true
					}
					this.queryParams.pageNum = this.queryParams.pageNum + 1
					this.loading = false
					this.isGetData = false
					this.skeletonLoading = false
				}
			})
		},
		fetchData() {
			let type = this.name || this.$route.query.type
			if (type === "record") {
				return network.post("/depart/approve/app/query", {
					workNumber: JSON.parse(localStorage.getItem("userDetail")).userName
				})
			}
			if (type === "todo") {
				// return network.post(`/depart/approve/500189/taskList`, {})
				return network.post(`/depart/approve/${JSON.parse(localStorage.getItem("userDetail")).userName}/taskList`, {})
			}
			if (type === "handler") {
				this.showCollo = true
				// return network.post(`/depart/approve/500189/handleList`, {})
				return network.post(`/depart/approve/${JSON.parse(localStorage.getItem("userDetail")).userName}/handleList`, {})
			}
		},
		goPage(path, item, event, classView) {
			let scrollTop = event.clientY || event.pageY
			localStorage.setItem("scrollTop", scrollTop)
			localStorage.setItem("page", JSON.stringify(this.queryParams))
			localStorage.setItem("pageSize", `${this.list.length}`)
			localStorage.setItem("classView", classView)
			localStorage.setItem("type", this.name)
			let params = {
				_t: Number(new Date())
			}
			if (item && item.processTask) {
				params.taskId = item.processTask.id
			}
			if (item && item.id) {
				params.id = item.id
			}
			if (this.name == "todo") {
				params.delForm = "opt"
			}
			if (this.name == "handler") {
				params.delForm = "handler"
			}
			routeTo({
				level: "secondRoute",
				info: {
					pageName: "recordDetail",
					query: {
						params
					}
				}
			})
		},
		formatDateTime(val) {
			return moment(val).format("YYYY-MM-DD HH:mm:ss")
		},
		getStatus(status) {
			if (status == -1) {
				return "已驳回"
			}
			if (status == 0) {
				return "已提交"
			}
			if (status == 1) {
				return "审批中"
			}
			if (status == 2) {
				return "已完成"
			}
		},
		getTypeName(arr, id) {
			if (!arr) {
				return
			}
			let find = arr.find((item) => item.id == id)
			if (find) {
				return find.name
			}
			return ""
		}
	}
}
</script>

<style lang="less" scoped>
.problem-item {
	::v-deep .van-cell__title {
		text-align: left;
	}
}

.sticky {
	position: fixed;
	top: 80vh;
	right: 50px;
	width: 60px;
	height: 60px;
	background: #1989fa;
	border-radius: 30px;
	display: flex;
	align-items: center;
	justify-content: center;

	。problem_btn {
	}
}
</style>
