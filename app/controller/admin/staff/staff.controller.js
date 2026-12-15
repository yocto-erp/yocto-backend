import express from "express";
import {ADMIN_URL} from "../constant.js";
import {userCompanyValid} from "../../../middleware/permission.middleware.js";
import {listStaff} from "../../../service/admin/staff/staff.service.js";
import {pagingParse} from "../../../middleware/paging.middleware.js";
import {successResponse} from "../../../util/response.util.js";


const router = express.Router();

router.get("/", pagingParse({
  column: 'id',
  dir: 'asc'
}), (req, res, next) => {
  return listStaff(req.user, req.paging).then(t => successResponse(res, t)).catch(next)
})


export function initAdminStaffController(app) {
  app.use(`${ADMIN_URL}/staff`, ...userCompanyValid, router);
}
