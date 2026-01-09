const validatePhoneNumber = (number: string): boolean => {
  const cleanNumber = number.replace(/[\s\-\(\)]/g, '')
  const phoneRegex =
    /^(\+7|8|7)?[\s\-]?(7\d{2}|9\d{2})[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/
  return phoneRegex.test(cleanNumber)
}

export default validatePhoneNumber
