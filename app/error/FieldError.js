export class FieldError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}
