export const hasText = (str) => {
  return str && str.length > 0
}

export const errorToTraceText = (error, includeStack = true) => {
  const rs = [];
  if (hasText(error.name)) {
    rs.push(error.name);
  }

  if (hasText(error.original?.code)) {
    rs.push(`Code: <strong>${error.original?.code}</strong>`);
  }
  if (hasText(error.original?.sqlMessage)) {
    rs.push(`Message: <strong>${error.original?.sqlMessage}</strong>`);
  }
  if (error.original?.errors?.length > 0) {
    rs.push(`Message: ${error.original.errors[0].message}`);
  }
  rs.push(`Message: <strong>${error.message}</strong>`);
  if (error.cause) {
    const {cause} = error
    if (cause.code) {
      rs.push(`<strong>${cause.code}</strong>`);
    }
    if (cause.message) {
      rs.push(cause.message)
    }
    if (Array.isArray(cause.errors)) {
      cause.errors.forEach((t) => {
        if (t.message) {
          rs.push(` - ${t.message}`)
        }
      })
    }
  }
  if (includeStack) {
    rs.push(error.stack);
  }

  return rs.join("\n");
};

export const uuidv4 = () => {
  return crypto.randomUUID();
}
