<template>
	<van-uploader accept="image/*" v-model="imageList" :multiple="true" :max-count="1" :max-size="maxSize"
		@oversize="oversize" :before-delete="beforeDelete" :after-read="afterRead"> </van-uploader>
</template>

<script>
import { Toast } from "vant"
import { getCurrUser } from "@/utils"
import { deleteFile, upload } from "@/api/Problem"

export default {
	name: "ImageUpload",
	props: {
		fileList: {
			type: Array,
			default: () => []
		},
		num: {
			type: Number,
			default: 0
		},
		upload: {
			type: Boolean,
			default: true
		}
	},
	data() {
		return {
			baseFilePath: process.env.VUE_APP_FILE_API,
			imageList: [],
			data: []
		}
	},
	created() {
		this.data = JSON.parse(JSON.stringify(this.fileList))
	},
	methods: {
		beforeRead(file) {
			// 校检文件类型

			let fileList = []
			if (!Array.isArray(file)) {
				fileList.push(file)
			} else {
				fileList = file
			}
			return true
		},
		maxSize(file) {
			console.log(file.size, 10 * 1024 * 1024)
			console.log(file.size >= 10 * 1024 * 1024)
			return file.size >= 10 * 1024 * 1024
		},
		oversize() {
			Toast("文件大小不能超过5M")
		},
		selectImg(event) {
			console.log("event")
			console.log(event)
			console.log(event.target)
			console.log(event.target.files[0])
			console.log(event.target.files)
		},
		afterRead(file) {
			console.log("================up=======")
			console.log(file)
			this.$emit("update:upload", false)
			let fileList = []
			if (!Array.isArray(file)) {
				if (file.file.size <= 0) {
					Toast("获取图片失败，请从手机相册上传")
					return
				}
				file.status = "uploading"
				file.message = "上传中..."
				fileList.push(file)
			} else {
				fileList = file.map((item) => {
					item.status = "uploading"
					item.message = "上传中..."
					return item
				})
			}
			console.log();
			let fd = new FormData()
			fileList.forEach((item) => {
				console.log(item.file)
				fd.append("multipartFiles", item.file)
			})
			// fd.append("user", getCurrUser())
			upload(fd)
				.then((value) => {
					fileList.forEach((item, index) => {
						item.status = "done"
						item.message = "上传成功"
					})
					value.forEach((item) => {
						this.data.push(item)
					})
					/*this.imageList = this.data.map((value1, index) => {
					return {
						url: this.baseFilePath + '/' + value1.filePath.substring(0, 8) + '/' + value1.filePath.substring(8),
						status: 'done',
						message: '上传成功'
					}
				})*/
					this.syncData()
				})
				.catch((reason) => {
					fileList.forEach((item) => {
						item.status = "done"
						item.message = "上传失败"
					})
				})
		},
		async beforeDeleteImg(index) {
			let fileInfo = this.data[index]
			try {
				let val = await deleteFile(fileInfo.id)
				if (val) {
					this.data.splice(index, 1)
					this.syncData()
				}
			} catch (e) { }
		},
		async beforeDelete(file, detail) {
			let fileInfo = this.data[detail.index]
			try {
				let val = await deleteFile(fileInfo.id)
				if (val) {
					this.data.splice(detail.index, 1)
					this.syncData()
				}
			} catch (e) { }
		},

		syncData() {
			this.$emit("update:fileList", this.data)
			this.$emit("update:num", this.data.length)
			this.$emit("update:upload", true)
		}
	}
}
</script>

<style scoped lang="less">

</style>
