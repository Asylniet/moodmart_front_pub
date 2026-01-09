export const cleanPhoneNumber = (phoneNumber: string) => {
  return phoneNumber.replace(/[\s()+-]+/g, '')
}
