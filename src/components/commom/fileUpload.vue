<template>
  <div>
    <van-uploader
      v-model="fileListInternal"
      :accept="acceptType"
      :multiple="true"
      :max-count="maxUploadCount"
      :max-size="maxSize"
      @oversize="oversize"
      :before-delete="beforeDelete"
      :after-read="afterRead"
      :before-read="beforeRead"
      :show-upload="fileListInternal.length < maxUploadCount"
    >
    </van-uploader>
  </div>
</template>

<script>
import { Toast } from 'vant'
import network from '../../utils/network'

export default {
  name: 'FileUpload',
  props: {
    fileList: {
      type: Array,
      default: () => []
    },
    fileTypes: {
      type: Array,
      default: () => ['*'] // e.g. ['.pdf', '.docx']
    },
    maxUploadCount: {
      type: Number,
      default: 5
    },
    maxSize: {
      type: Number,
      default: 10 * 1024 * 1024 // 10MB
    }
  },
  computed: {
    acceptType() {
      return this.fileTypes.join(',')
    }
  },
  data() {
    return {
      fileListInternal: [],
      data: []
    }
  },
  created() {
    this.data = JSON.parse(JSON.stringify(this.fileList))
  },
  methods: {
    beforeRead(file) {
      const files = Array.isArray(file) ? file : [file]
      const allowed = this.fileTypes.map((type) => type.toLowerCase())

      for (let f of files) {
        const ext = f.name?.split('.').pop().toLowerCase()
        if (this.fileTypes[0] !== '*' && !allowed.includes(`.${ext}`)) {
          Toast.fail(
            `不支持的文件类型：.${ext}，请上传以下类型的文件：${this.fileTypes.join(
              ', '
            )}`
          )

          return false
        }
      }

      if (this.data.length + files.length > this.maxUploadCount) {
        Toast.fail(`最多只能上传 ${this.maxUploadCount} 个文件`)
        return false
      }

      return true
    },

    afterRead(file) {
      const files = Array.isArray(file) ? file : [file]

      files.forEach((item) => {
        const raw = item.file
        const ext = raw.name.split('.').pop().toLowerCase()
        const safeName = `${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 8)}.${ext}`

        // 关键：直接替换 item.file
        const newFile = new File([raw], safeName, { type: raw.type })
        item.file = newFile
        item.name = safeName

        this.uploadFile(item)
      })
    },
    uploadFile(file) {
      let fd = new FormData()
      fd.append('file', file.file)

      file.status = 'uploading'

      network
        .post('/bu/fileInfo/upload/file', fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        .then((res) => {
          if (res.code === 200) {
            file.status = 'done'
            console.log('file.file', file.file)
            file.name = file.file.name
            // this.data.push(res.data[0].fileName)
            this.data.push(res.data[0].id)
            this.syncData()
          } else {
            file.status = 'failed'
            Toast.fail('上传失败')
          }
        })
        .catch(() => {
          file.status = 'failed'
          Toast.fail('上传失败')
        })
    },
    deleteFile(index) {
      this.data.splice(index, 1)
      this.syncData()
    },
    beforeDelete(file, detail) {
      this.fileListInternal.splice(detail.index, 1)
      this.deleteFile(detail.index)
      return false
    },
    oversize() {
      Toast.fail('文件大小不能超过10MB')
    },
    syncData() {
      console.log('this.data-syncData', this.data)
      this.$emit('update:fileList', this.data)
    }
  }
}
</script>

<style scoped lang="less"></style>
