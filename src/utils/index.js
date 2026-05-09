import Cookies from "js-cookie";

export function getCurrUser() {
    return Cookies.get('currUser') || localStorage.getItem('currUser')

}

export function formatDate(cellValue) {
    if (cellValue == null || cellValue === "") return "";
    let date = new Date(cellValue)
    let year = date.getFullYear()
    let month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
    let day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
    let hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
    let minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
    let seconds = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
    return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds
}


export function formatMonthDay(cellValue) {
    if (cellValue == null || cellValue === "") return "";
    let date = new Date(cellValue)
    let month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
    let day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
    let hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
    let minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()

    return month + '-' + day + ' ' + hours + ':' + minutes
}

export function getCurrDateNextYear() {
    let date = new Date();
    date.setFullYear(date.getFullYear() + 1)
    return date
}

export function getCurrDatePrevTenYear() {
    let date = new Date();
    date.setFullYear(date.getFullYear() - 10)
    return date
}

export function genUuid() {
    function s4() {
        return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1)
    }

    return s4() + s4() + '-' + s4() + '-' + s4() + '-' + s4() + s4()
}

export const TASK_DEFINE_KEY = [
    'usertask2',
    'usertask3',
    'usertask4',
]

