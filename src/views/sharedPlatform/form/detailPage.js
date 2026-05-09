//
const promoItem = [
  {
    field: 'applyReason',
    label: '申请原因',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      value: '',
      readonly: true,
    },
  },
  {
    field: 'promoType',
    label: '宣传形式',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      value: '',
    },
  },
  {
    field: 'placementLocation',
    label: '摆放位置',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'placementNote',
    label: '摆放位置备注',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'placementQuantity',
    label: '摆放数量',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: false,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'placementDuration',
    label: '摆放期限',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'deptLeader',
    label: '申请处室负责人',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'deptHead',
    label: '申请部门负责人',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
]
const itemExitForm = [
  {
    field: 'applicationReason',
    label: '申请事由',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'deptHead',
    label: '申请部门/单位负责人',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
]
const keyAllocation = [
  {
    field: 'roomNo',
    label: '申请房间',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'tel',
    label: '联系电话',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },

  {
    field: 'reasonForIncrease',
    label: '增配事由',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: false,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'quantity',
    label: '数量',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      placeholder: '',
      readonly: true,
      value: '',
    },
  },
]

const mediaForm = [
  {
    field: 'contentToPlay',
    label: '播放内容',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'playDuration',
    label: '播放期限',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      placeholder: '',
      readonly: true,
      value: '',
    },
  },
]
const officeRoom = [
  {
    labelAlign: 'left',
    field: 'roomNo',
    label: '申请房间',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'officeStaffCount',
    label: '办公人数',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },

  {
    field: 'usagePurpose',
    label: '用途',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: false,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'usageTime',
    label: '使用时间',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      placeholder: ' ',
      readonly: true,
      value: '',
    },
  },
  {
    field: 'tel',
    label: '联系电话',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
  {
    field: 'deptHead',
    label: '申请部门/单位负责人',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      readonly: true,
      placeholder: ' ',
      value: '',
    },
  },
]
const shiftRoom = [
  {
    field: 'applicationReason',
    label: '申请事由',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      placeholder: '',
      value: '',
    },
  },
  {
    field: 'depHead',
    label: '申请部门负责人',
    inputAlign: 'right',
    config: {
      labelAlign: 'left',
      show: true,
      placeholder: '',
      value: '',
    },
  },
]
// export default formList
export {
  shiftRoom,
  officeRoom,
  mediaForm,
  keyAllocation,
  itemExitForm,
  promoItem,
}
