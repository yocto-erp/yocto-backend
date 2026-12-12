import express from "express";
import {successResponse} from "../../util/response.util.js";
import {appLog} from "../../config/winston.js";
import {API_URL} from "../constant.js";
import {validate} from "../../middleware/validate.js";
import {emailLogin} from "../../service/aaa/auth/auth-email.service.js";
import {jwtMiddleware} from "../../service/aaa/passport.service.js";
import {companySelectionSchema} from "../../middleware/validation/company-selection.schema.js";
import {getListActiveCompany, selectCompany} from "../../service/user/company/company-selection.service.js";


const router = express.Router();

router.get("/", (req, res, next) => {
  return getListActiveCompany(req.user).then(t => successResponse(res, t)).catch(next)
});

router.post("/", validate(companySelectionSchema), (req, res, next) => {
  appLog.info(`user select company: ${JSON.stringify(req.body)}`);
  return selectCompany(req.user, req.body).then(t => successResponse(res, t)).catch(next);
});


export function initUserCompanyController(app) {
  app.use(`${API_URL}/user/company`, jwtMiddleware, router);
}
