export function getFormValue(form) {
  const value = {}
  form.forEach((item) => {
    if (item.field) {
      value[item.field] = item.config.value
    }
  })
  return value
}
export function setFormValue(form, data) {
  form.forEach((item) => {
    if (item.field) {
      item.config.value = data[item.field]
    }
  })
}
export function resetFormValue(form) {
  form.forEach((item) => {
    item.config.value = ''
  })
}
export function requiredChecked(form) {
  let required = true
  form.every((item, index) => {
    if (item.config.required && !item.config.value && item.config.show) {
      Toast(`${item.label}不能为空`)
      required = false
      return false
    }
    return true
  })
  return required
}
