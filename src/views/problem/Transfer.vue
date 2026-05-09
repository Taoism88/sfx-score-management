<template>
  <div>
    <van-form validate-first @failed="onFailed" ref="form">
      <van-field
          required
          readonly
          clickable
          name="pickerDevice"
          :value="form.userName"
          label="工程师"
          placeholder="请选择工程师"
          right-icon="arrow-down"
          @click="showUserPicker = true"
          :rules="[{ required: true,trigger:'onBlur/onChange' }]"
      />

      <van-field
          v-model="form.comment"
          rows="4"
          autosize
          label="备注"
          type="textarea"
          placeholder="请输入备注"
      />
      <van-cell class="left_cell">
        <template #title>
          <span class="custom-title">图片上传</span>
        </template>
        <template #right-icon>
          <span>{{ num }}/9</span>
        </template>
      </van-cell>
      <van-field name="uploader" label=""
      >

        <template #input>
          <image-upload :file-list.sync="form.buFileInfoList" :num.sync="num"></image-upload>

        </template>
      </van-field>
      <div style="margin: 16px;">
        <van-button block type="info" native-type="button"
                    :loading="btnLoading"
                    loading-text="加载中..."
                    @click="submit">提交
        </van-button>
      </div>
    </van-form>


    <van-popup v-model="showUserPicker" position="bottom">
      <van-picker
          show-toolbar
          :columns="userColumns"
          @confirm="onConfirmUser"
          @cancel="showUserPicker = false"
      >
        <template #option="option">
          <div>{{ option.userName }}</div>
        </template>
      </van-picker>
    </van-popup>

    <!--    <van-popup v-model="showUserPicker" round position="bottom" :style="{ height: '85%' }">
          <div class="searchBox">
            <div class="search_top">
              <van-search
                  v-model="userSearch.userName"
                  show-action
                  placeholder="请输入姓名或工号"
                  @input="onSearch"
                  @search="onSearch"
                  @cancel="onCancel"
              >
                <template #action>
                  <div style="color: #1989fa" @click="onConfirmOfficeDirector">确认</div>
                </template>
              </van-search>
            </div>
            <van-checkbox-group v-model="userData.select" :max="max" ref="checkboxGroup" class="checkboxGroup">
              <van-cell-group>
                <van-cell v-for="(item,index) in userColumns" :key="item.workNum+index"
                          @click="selectChange(item,index)">
                  <template #title>
                    <div class="user_list_item">
                      <van-checkbox :name="item.workNum" ref="checkboxes"/>
                      <div class="user_item">
                        <div>{{ item.userName + '(' + item.workNum + ')' }}</div>
                      </div>
                    </div>
                  </template>

                </van-cell>
              </van-cell-group>
            </van-checkbox-group>
          </div>
        </van-popup>-->

  </div>
</template>

<script>
import {Toast} from "vant";
import ImageUpload from "@/components/commom/ImageUpload";

import {transfer, assign, getServiceUsers} from "@/api/Problem";
import {getCurrUser} from "@/utils";

export default {
  name: "Transfer",
  components: {ImageUpload},

  data() {
    return {
      type: null,
      btnLoading: false,
      showUserPicker: false,
      userColumns: [],
      num: 0,
      form: {
        userName: null,
        userId: null,
        taskId: null,
        busId: null,
        comment: null,
        buFileInfoList: []
      },
      //通讯录选人
      max: 1,
      userSearch: {
        userName: null,
      },
      userData: {
        loading: false,
        finished: false,
        list: [],
        total: 0,
        select: [],

      },
      selectObj: {},
    }
  },
  created() {
    this.type = this.$route.query.type
    this.form.taskId = this.$route.query.taskId
    this.form.busId = this.$route.query.busId
    getServiceUsers({taskId: this.form.taskId, action: this.type}).then(value => {
      this.userColumns = value
    })
    if (this.type === 'assign') {

      this.form.comment = '请帮助申报人解决问题，感谢！'
    } else {
      this.form.comment = '请工程师尽快到位解决，辛苦！'
    }


  },
  methods: {
    goPage() {
      this.$router.push('/problem/solution')
    },
    searchUser() {
      getServiceUsers({
        taskId: this.form.taskId,
        action: this.type,
        ...this.userSearch
      }).then(value => {
        this.userColumns = value
      })
    },
    selectChange(item, index) {
      console.log(this.$refs)
      if (this.max > 0) {
        this.$refs.checkboxGroup.toggleAll(false);
      }
      this.$refs.checkboxes[index].toggle();
      this.$set(this.selectObj, item.workNum + '', item)
    },
    onSearch() {
      console.log(this.userSearch.userName)
      this.userSearch = {
        userName: this.userSearch.userName,
      };
      let select = this.userData.select
      this.userData = {
        loading: false,
        finished: false,
        list: [],
        total: 0,
        select: select ? select : [],
      }
      this.searchUser()
    },
    onCancel() {
      this.showUserPicker = false
    },
    onConfirmOfficeDirector() {
      console.log(this.userData.select)

      if (this.max > 0) {
        if (this.userData.select.length > 0) {
          this.form.userName = this.selectObj[this.userData.select[0]].userName
          this.form.userId = this.userData.select[0]
        }
        this.$refs.checkboxGroup.toggleAll(false);
      } else {

      }
      this.showUserPicker = false
      //清空
      this.userSearch = {
        userName: null,
      };
    },
    onConfirmUser(value) {
      this.form.userName = value.userName;
      this.form.userId = value.workNum;
      this.showUserPicker = false;
    },

    onFailed(errorInfo) {
      console.log('failed', errorInfo);
    },
    submit() {
      this.btnLoading = true

      this.$refs.form.validate().then(() => {
        this.submitData()
      }).catch(reason => {
        this.btnLoading = false
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: '请填写必填项'
        });
      })


    },
    async submitData() {
      const load = Toast.loading({
        message: '加载中...',
        forbidClick: true,
        loadingType: 'spinner',
      });
      let val = null
      try {
        if (this.type === 'transfer') {
          val = await transfer(getCurrUser(), this.form);
        } else if (this.type === 'assign') {
          val = await assign(getCurrUser(), this.form);
        }
        if (val) {
          this.btnLoading = false
          this.$router.replace({
            path: '/home',
            query: {_t: (+new Date())}
          })
          Toast.success({
            duration: 2000,
            forbidClick: true,
            message: '保存成功'
          });
        }
      } catch (e) {
        load.clear()
        this.btnLoading = false
        Toast.fail({
          duration: 1000,
          forbidClick: true,
          message: '系统故障，请联系信息化中心'
        });

      }
    }
  }
}
</script>

<style scoped>

</style>
