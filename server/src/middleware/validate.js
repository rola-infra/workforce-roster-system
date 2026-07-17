import AppError from '../utils/AppError.js';

export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    console.dir(result, { depth: null });

    if (!result.success) {
      const message = result.error.issues[0].message;
      return next(new AppError(message, 400));
    }

    req[source] = result.data;
    next();
  };
};
