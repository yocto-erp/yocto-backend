import express from "express";
import {successResponse} from "../../util/response.util.js";
import {appLog} from "../../config/winston.js";
import {API_URL} from "../constant.js";
import {validate} from "../../middleware/validate.js";
import {emailAuthSchema} from "../../middleware/aaa/email-auth.schema.js";


const router = express.Router();

router.post(
  "/email", validate(emailAuthSchema),
  (req, res, next) => {
    appLog.info(`email login: ${JSON.stringify(req.body)}`);
    return successResponse(res, {ok: 1});
  }
);


export function initAuthController(app) {
  app.use(`${API_URL}/auth`, router);
}
