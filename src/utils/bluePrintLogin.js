import store from '../store/store.config'
import projectConfig from '../../project.config'
import {
  setToken,
  storeData
} from '@/utils/auth'
import router from '@/router'
import axios from 'axios'
import AESUtil from '@/utils/AESUtil'
import {Toast} from 'vant'

const GetQueryString = (
  name
) => {
  const reg = new RegExp(
    `(^|&)${name}=([^&]*)(&|$)`
  )
  const r =
    window.location.search
      .substr(1)
      .match(reg)
  console.log(r)
  if (r != null)
    return unescape(r[2])
  return null
}

const bluePrintLogin = () =>
  new Promise(() => {
    // axios.get(`/sns/oauth2/access_token?code=${GetQueryString('code')}&appid=${projectConfig.appid}&secret=${projectConfig.secret}&grant_type=authorization_code`).then((result) => {
    axios
      .get(
        `/v1/apptoken/create?grant_type=client_credential&appid=${projectConfig.appid}&secret=${projectConfig.secret}`
      )
      .then((result) => {
        let res = result.data
        if (
          res.errCode === 0
        ) {
          axios
            .get(
              `/oauth2/authorize?appid=${projectConfig.appid}&redirect_uri=https://comacplus.e.lanxin.cn:10443/user/passport&response_type=code&scope=basic_userinfor&state=1`
            )
            .then(
              (response) => {
                console.log(
                  '===================================='
                )
                console.log(
                  response
                )
                console.log(
                  '===================================='
                )
              }
            )
          //出现错误码授权没过或者 code没有值
          // if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent) || /(Android)/i.test(navigator.userAgent)) {
          // window.location.href = `https://comac.e.lanxin.cn/oauth2/authorize?appid=${projectConfig.appid}&redirect_uri=${window.location.origin}/app/&response_type=code&scope=basic_userinfor&state=1`;
          //     //window.location.href = `https://comac.e.lanxin.cn/connect/oauth2/authorize?appid=${projectConfig.appid}&redirect_uri=${window.location.origin}/${projectConfig.sysId}/&response_type=code&scope=snsapi_userinfo&state=1`;
          // } else {
          //     window.location.href = `https://comac.e.lanxin.cn/oauth2/show?appid=${projectConfig.appid}&redirect_uri=${window.location.origin}/&response_type=code&scope=snsapi_userinfo&state=STATE`;
          // }
        } else {
          let userUrl =
            '/sns/userinfo?access_token=' +
            res.access_token +
            '&mobile=' +
            res.openid
          axios
            .get(userUrl)
            .then(
              (
                userResponse
              ) => {
                console.log(
                  '============================授权sucess---'
                )
                let userInfoRes =
                  userResponse.data
                let mobile =
                  userInfoRes
                    .openOrgMemberList[0]
                    .mobile
                let serialNumber =
                  userInfoRes
                    .openOrgMemberList[0]
                    .serialNumber
                let userName =
                  serialNumber
                    ? serialNumber
                    : mobile
                axios
                  .post(
                    '/api/app/login',
                    {
                      userName:
                        userName,
                      nickName:
                        userInfoRes
                          .openOrgMemberList[0]
                          .name,
                      password:
                        AESUtil.aesEncrypt(
                          userName
                        ),
                      phonenumber:
                        mobile,
                      avatar:
                        userInfoRes
                          .openOrgMemberList[0]
                          .photoResId,
                      userUniId:
                        userInfoRes
                          .openOrgMemberList[0]
                          .userUniId
                    }
                  )
                  .then(
                    (
                      appRes
                    ) => {
                      console.log(
                        appRes
                      )
                      let loginUser =
                        appRes.data
                      if (
                        loginUser.code ===
                        200
                      ) {
                        //存储项目用户
                        store.commit(
                          'saveUserDetail',
                          loginUser
                        )
                        storeData(
                          'login',
                          'true'
                        )
                        console.log(
                          router.currentRoute
                        )
                        if (
                          router.currentRoute.path.indexOf(
                            'home'
                          ) >=
                          0
                        ) {
                          location.reload()
                        } else {
                          router
                            .replace(
                              {
                                path: '/home'
                              }
                            )
                            .then()
                        }
                      } else {
                        Toast.fail(
                          {
                            duration: 1000,
                            forbidClick: true,
                            message:
                              loginUser.msg
                          }
                        )
                      }
                    }
                  )
                  .catch(
                    (
                      reason
                    ) => {
                      console.log(
                        reason
                      )
                    }
                  )
                //end app login
              }
            )
        }
      })
  })
export default bluePrintLogin
