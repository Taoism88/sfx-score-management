import router from '@/router';
import { getToken } from "@/utils/auth";
import projectConfig from "../../project.config";

router.beforeEach((to, from, next) => {
    if (to.meta.title) {
        document.title = to.meta.title
        // 如果是 iOS 设备，则使用如下 hack 的写法实现页面标题的更新
        if (navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)) {
            const hackIframe = document.createElement('iframe');
            hackIframe.style.display = 'none';
            hackIframe.src = '/app/favicon.ico?r=' + Math.random();
            document.body.appendChild(hackIframe);
            setTimeout(_ => {
                document.body.removeChild(hackIframe)
            }, 300)
        }
        let iframe = document.createElement('iframe');
        iframe.style.visibility = 'hidden';
        iframe.style.width = '1px';
        iframe.style.height = '1px';
        iframe.onload = function () {
            setTimeout(function () {
                document.body.removeChild(iframe);
            }, 0);
        };
        document.body.appendChild(iframe);
    }

    if (getToken()) {
        next()
    } else {

        //通过蓝信获取用户信息
        next();
    }

})

router.afterEach((to, from, next) => {
    window.scrollTo(0, 0);

    if (to.path !== '/home' && to.path !== '/') {

        //隐藏右上角搜索按钮
        // console.log('路由隐藏右上角搜索按钮')
        // lx.registerMenu({
        //     menuItem: 'send',
        //     style: 'text',
        //     menuName: '',
        //     success: function (res) {
        //         console.log('-------搜索sousuo')

        //     }

        // })


    }
});
