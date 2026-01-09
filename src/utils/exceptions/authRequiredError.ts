export class AuthRequiredError extends Error {
  constructor(message = 'Войдите, чтобы продолжить') {
    super(message)
    this.name = 'AuthRequiredError'
  }
}
