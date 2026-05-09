<template>
  <div class="zfbz_home">
    <signPromiseText :show-title="true"></signPromiseText>
    <div class="img-wrap">
      <img :src="imgSrc" alt="" v-if="imgSrc" @click="imgClick" />
      <van-image-preview v-model="imgShow" :images="images" />
    </div>
    <div class="button-wrap">
      <van-button @click="rightMenu" class="applyButton">签名</van-button>
      <van-button class="applyButton" @click="cancelImg">撤销</van-button>
    </div>
    <div class="opt">
      <van-button class="applyButton" color="#457CBC" @click="submitSign">提交</van-button>
    </div>
    <van-dialog v-model="promiseShow" title="签名承诺" lock-scroll overlay showCancelButton cancelButtonColor="red" :showConfirmButton="false">
      <div class="btn-wrap">
        <VueSignaturePad width="100%" height="400px" style="border: 1px dashed #ccc" ref="signaturePad" />
        <div class="sign-opt" style="display: flex">
          <van-button color="#3370FF" @click="save" block type="info">保存</van-button>
          <van-button @click="undo" block type="default">撤销</van-button>
          <van-button @click="clear" block type="default">清除</van-button>
        </div>
      </div>
    </van-dialog>
  </div>
</template>

<script>
  import {Toast} from 'vant'
  import TabCell from '@/components/tab/TabCell'
  import {VueSignaturePad} from 'vue-signature-pad'
  import {ImagePreview} from 'vant'
  import axios from 'axios'
  import {sysId} from '../../../project.config'
  import network from '../../utils/network'
  import routeTo from '../../utils/routeTo'
  import signPromiseText from '../../components/tab/signPromiseText.vue'

  export default {
    name: 'Home',
    components: {
      TabCell,
      VueSignaturePad,
      [ImagePreview.Component.name]: ImagePreview.Component,
      signPromiseText
    },
    data() {
      return {
        isShow: true,
        xzEnable: false,
        xzUrl: '',
        promiseShow: false,
        imgSrc: '',
        imgShow: false,
        images: [],
        applicationId: '',
        userInfo: {}
      }
    },
    created() {
      const a = JSON.parse(sessionStorage.getItem('lxInfo'))
      this.userInfo.userId = JSON.parse(sessionStorage.getItem('userDetail')).userId
      this.userInfo.name = a.name
      const b = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments[1].name
      const c = JSON.parse(sessionStorage.getItem('lxInfoOrg'))[0].ancestorDepartments[0].name
      this.userInfo.dept = `${b}-${c}`
      this.userInfo.creatorCode = a.employeeNumber
    },
    mounted() {},
    methods: {
      imgClick() {
        this.imgShow = true
        this.images = [this.imgSrc]
      },
      rightMenu() {
        this.promiseShow = true
      },
      clear() {
        this.$refs.signaturePad.clearSignature()
        this.$toast.success('清除成功')
      },
      undo() {
        this.$refs.signaturePad.undoSignature()
        this.$toast.success('撤销成功')
      },
      save(showtip = true) {
        const {isEmpty, data} = this.$refs.signaturePad.saveSignature()
        if (isEmpty) {
          this.$toast('请先签名')
        } else {
          if (showtip) {
            let a = JSON.parse(sessionStorage.getItem('userDetail'))
            let fd = new FormData()
            let tImg = this.dataURLtoFile(data, a.userName)
            fd.append('multipartFiles', tImg)
            fd.append('userId', a.userId)
            axios({
              url: `/system/application/upload/file?sysid=${sysId}`,
              method: 'post',
              headers: {
                Authorization: 'Bearer ' + sessionStorage.getItem('token'),
                'Content-Type': 'multipart/form-data'
              },
              data: fd
            }).then((res) => {
              if (res.data.code == 200) {
                this.applicationId = res.data.data[0].cid
                this.$toast.success('签名保存上传成功')
                this.promiseShow = false
                this.imgSrc = data
              } else {
                Toast(res.msg)
              }
            })
          }
        }
      },
      cancelImg() {
        if (this.imgSrc) {
          this.images = []
          this.imgSrc = ''
          this.applicationId = ''
          this.$toast.success('撤销成功')
        }
      },
      dataURLtoFile(dataurl, filename) {
        var arr = dataurl.split(','),
          mime = arr[0].match(/:(.*?);/)[1],
          bstr = atob(arr[1]),
          n = bstr.length,
          u8arr = new Uint8Array(n)
        var type = arr[0].match(/:(.*?);/)[1]
        var fileExt = type.split('/')[1]
        while (n--) {
          u8arr[n] = bstr.charCodeAt(n)
        }
        return new File([u8arr], `${filename}.` + fileExt, {type: mime})
      },
      submitSign() {
        if (this.applicationId) {
          const submitObj = {
            ...this.userInfo,
            applicationIds: [
              {
                cid: this.applicationId
              }
            ],
            stringMap: {}
            //   createTime: DateFormat("YYYY-mm-dd HH:MM:SS", new Date()),
          }
          network.post('/sh/sign/insert', submitObj).then((res) => {
            if (res.code === 200) {
              Toast.success({
                duration: 2000,
                forbidClick: true,
                message: res.msg + '，即将返回'
              })
              setTimeout(() => {
                // routeTo({
                //   level: 'firstRoute',
                //   info: {
                //     pageName: 'myIndex'
                //   }
                // })
                this.$router.replace('/home')
              }, 1000)
            } else {
              Toast.fail({
                duration: 2000,
                forbidClick: true,
                message: res.msg
              })
            }
          })
        } else {
          Toast.fail({
            duration: 2000,
            forbidClick: true,
            message: '请完成签名承诺后再试！'
          })
        }
      }
    }
  }
</script>

<style lang="less" scoped>
  .zfbz_home {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow-y: auto;
  }

  .info {
    margin: 8px;
    font-size: 14px;
    padding: 16px;
    color: rgb(78, 78, 78);
    border-radius: 5px;
    box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    background-color: white;

    .tittle {
      /* 上海航空工业（集团）有限公司 青年人才租房补助工作方案 */
      color: rgb(69, 124, 188);
      font-family: Microsoft YaHei;
      font-size: 20px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0px;
      text-align: center;
      font-weight: bold;
    }

    .blank {
      height: 16px;
    }

    .article {
      margin-top: 8px;
    }
  }
  .img-wrap {
    width: calc(100% - 2px);
    height: calc(100% - 540px);
    border: 1px solid #dad8d8;
    img {
      width: 70%;
      height: 100%;
    }
  }
  .button-wrap {
    display: flex;
    flex-direction: row;
    .applyButton {
      border-radius: 5px;
      bottom: 0;
      width: 60%;
      display: block;
      margin: auto;
      margin-bottom: 16px;
      left: 0;
      right: 0;
    }
  }
  .opt {
    position: fixed;
    bottom: 0;
    width: 100%;
    .applyButton {
      /* 移动/按钮/一级按钮 */
      // position:fixed;
      border-radius: 5px;
      bottom: 0;
      width: 60%;
      display: block;
      margin: auto;
      margin-bottom: 10px;
      left: 0;
      right: 0;
    }
  }
  /deep/.van-image {
    background-color: aliceblue !important;
  }
  /deep/.van-image-preview__image {
    background-color: aliceblue !important;
  }
</style>
