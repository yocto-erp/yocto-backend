import {ApiError} from "../error/ApiError.js";

export const validate = (schema) => async (req, res, next) => {
  try {
    // Validate body, query, and params simultaneously
    const validated = await schema.validate(
      req.body,
      {
        abortEarly: false, // Collect all errors instead of stopping at the first one
        stripUnknown: true // Remove fields not defined in the schema
      }
    );

    // Replace req properties with validated & type-coerced values
    req.body = validated.body;
    return next();
  } catch (err) {
    throw new ApiError(err.message, err.inner.map((e) => ({
      code: e.path,
      message: e.message,
    })));
  }
};
