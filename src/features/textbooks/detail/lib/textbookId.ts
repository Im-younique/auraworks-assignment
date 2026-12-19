// 주소의 [id]는 사용자가 고칠 수 있으므로 양의 정수만 받는다. 아니면 null(요청하지 않음).
export const parseTextbookId = (value: unknown) => {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null
  const id = Number(value)
  return Number.isSafeInteger(id) && id > 0 ? id : null
}
