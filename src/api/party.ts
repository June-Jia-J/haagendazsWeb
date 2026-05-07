/** 派对预订表单 */
export interface PartyBookingForm {
  contactName: string
  phone: string
  partyDate: string
  partySize: number
  storeId: string
  remark?: string
}

export interface SubmitResult {
  success: boolean
  message?: string
}

/** 提交预订（当前模拟成功，可选写入 store） */
export function submit(_data: PartyBookingForm): Promise<SubmitResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: '预订提交成功' })
    }, 500)
  })
}
