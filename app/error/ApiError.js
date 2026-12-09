export class ApiError extends Error {
  constructor(message, errors = []) {
    super(message);
    this.errors = errors;
  }
}

export const badRequest = (code, message) => {
  return new ApiError(message, [{
    code, message
  }])
}
