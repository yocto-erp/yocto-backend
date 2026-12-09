import {appLog} from "../config/winston.js";
import {errorToTraceText} from "../util/string.util.js";
import {ApiError} from "../error/ApiError.js";

const SYSTEM_ERROR = Object.freeze(["EACCES", "EPERM"]);

export function isSystemError(err) {
  return err && err.code && SYSTEM_ERROR.indexOf(err.code) >= 0;
}

export const handleGlobalError = (app) => {
  app.use((err, req, res, next) => {
    appLog.error(`message - ${err.message}, stack trace - ${err.stack}`);
    next(err);
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (!isSystemError(err)) {
      res.statusMessage = "Bad Request";
      if (err instanceof ApiError) {
        res
          .status(400)
          .json(err.errors);
      } else {
        res
          .status(400)
          .json([{code: err.code, message: err.message}]);
      }
    } else {
      res.statusMessage = "Unknown Error";
      res
        .status(400)
        .json([{name: "error", code: 400, message: err.message}]);
    }
  });
  process.on("uncaughtException", (err) => {
    // Handle the error safely
    appLog.error(errorToTraceText(err));
  });

  process.on("unhandledRejection", (reason) => {
    appLog.error(errorToTraceText(reason));
  });
};
