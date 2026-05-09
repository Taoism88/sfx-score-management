<template>
  <div style="text-align: left;">

    <div style="padding: 5px 15px">
      <div v-html="richText"></div>

    </div>
  </div>
</template>

<script>
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";
import {getEnableForm} from "@/api/Problem";

export default {
  name: 'Solution',
  data() {
    return {
      richText: '',
      form: {
        formJson: '',
      },
    }
  },
  created() {
    this.getData()
  },
  methods: {
    getData() {
      getEnableForm().then(res => {
        console.log(res)
        if (res) {
          this.form = res
          let formJson = this.form.formJson
          let json = JSON.parse(formJson)
          this.richText = json.solution
        }
      })
    }
  }
}
</script>

<style lang="less" scoped>
p {
  margin-top: 5px;
}
</style>
