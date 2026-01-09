export function capitalize(val: string) {
  if (!val) return ''
  return val && String(val).charAt(0).toUpperCase() + String(val).slice(1)
}
