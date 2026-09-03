module.exports = {
  lintOnSave: false,
  // 默认情况下，Vue CLI 会假设你的应用是被部署在一个域名的根路径上
  // 例如 https://www.XX.com/。如果应用被部署在一个子路径上，你就需要用这个选项指定这个子路径。例如，如果你的应用被部署在 https:/www.XX.com/app/，则设置 baseUrl 为 /app/。
  publicPath: process.env['VUE_APP_BASE_API'],

  // 在npm run build 或 yarn build 时 ，生成文件的目录名称（要和baseUrl的生产环境路径一致）（默认dist）
  outputDir: 'pointsManagement_test',
  chainWebpack: (config) => {
    config.plugin('html').tap((args) => {
      args[0].title = '商飞行积分管理系统'
      return args
    })
  },
  configureWebpack: {
    module: {
      rules: [
        {
          test: /\.html$/,
          use: 'raw-loader'
        }
      ]
    }
  },
  devServer: {
    host: '0.0.0.0',
    port: 8080,
    open: true,
    sockHost: 'http://localhost', //添加配置
    proxy: {
      '/oauth2': {
        target: 'https://comac.e.lanxin.cn/',
        secure: false,
        changeOrigin: true
      },
      '/v1': {
        target: 'https://comac.e.lanxin.cn/',
        secure: false,
        changeOrigin: true
      },
      // '/': {
      //   target: `https://comac-f.e.lanxin.cn/`,
      //   secure: false, // 如果是https接口，需要配置这个参数
      //   changeOrigin: true //是否跨域
      // },
      '/test_api': {
        // target: `http://6.40.15.196:8090`,
        // target: `http://10.36.165.222:8090`,
        // target: `http://10.210.152.186:8090`,
        //target: `http://10.210.177.101:8090`,
        target: `http://10.36.165.60:8090,`,

        secure: false, // 如果是https接口，需要配置这个参数
        changeOrigin: true, //是否跨域
        pathRewrite: {
          ['^' + '/test_api']: ''
          // '/pointsManagement_prd': '/',
          // pathRewrite: { ['^' + process.env.VUE_APP_BASE_API]: '' }, // 重定向路径
        }
      },
      // 新增对 /app 开头接口的拦截
      '/app': {
        target: `http://10.36.165.60:8090`,
        //target: `http://10.210.177.101:8090`,
        changeOrigin: true,
        secure: false
      },
      '/bu': {
        target: `http://10.36.165.60:8090`,
        //target: `http://10.210.177.101:8090`,
        changeOrigin: true,
        secure: false
      }

      // [process.env.VUE_APP_BASE_API]: {
      //   target: `http://10.210.152.186:8090`,
      //   changeOrigin: true,
      //   pathRewrite: { ['^' + process.env.VUE_APP_BASE_API]: '' }, // 重定向路径
      // },
    },
    disableHostCheck: true
  }
}
