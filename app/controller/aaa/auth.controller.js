import express from "express";
import {successResponse} from "../../util/response.util.js";
import {appLog} from "../../config/winston.js";
import {API_URL} from "../constant.js";
import {validate} from "../../middleware/validate.js";
import {emailAuthSchema} from "../../middleware/validation/aaa/email-auth.schema.js";
import {emailLogin} from "../../service/aaa/auth/auth-email.service.js";
import {jwtMiddleware} from "../../service/aaa/passport.service.js";
import {userCompanyValid} from "../../middleware/permission.middleware.js";


const router = express.Router();

router.get(
  "/information", jwtMiddleware,
  (req, res, next) => {
    return successResponse(res, req.user)
  }
);

router.get(
  "/test", ...userCompanyValid,
  (req, res, next) => {
    return successResponse(res, req.user)
  }
);

router.post(
  "/email", validate(emailAuthSchema),
  (req, res, next) => {
    appLog.info(`email login: ${JSON.stringify(req.body)}`);
    return emailLogin(req.body).then(t => successResponse(res, t)).catch(next);
  }
);


export function initAuthController(app) {
  app.use(`${API_URL}/auth`, router);
}
