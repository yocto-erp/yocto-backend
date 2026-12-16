import express from "express";
import {ADMIN_URL} from "../constant.js";
import {userCompanyValid} from "../../../middleware/permission.middleware.js";
import {createStaff, deleteStaff, getStaff, listStaff} from "../../../service/admin/staff/staff.service.js";
import {pagingParse} from "../../../middleware/paging.middleware.js";
import {successResponse} from "../../../util/response.util.js";
import {validate} from "../../../middleware/validate.js";
import {staffFormSchema} from "../../../middleware/validation/staff/staff-form.schema.js";


const router = express.Router();

router.get("/", pagingParse({
  column: 'id',
  dir: 'asc'
}), (req, res, next) => {
  return listStaff(req.user, req.paging).then(t => successResponse(res, t)).catch(next)
})

router.post("/", validate(staffFormSchema), (req, res, next) => {
  return createStaff(req.user, req.body).then(t => successResponse(res, t)).catch(next)
})

router.get("/:id", (req, res, next) => {
  return getStaff(req.user, req.params.id).then(t => successResponse(res, t)).catch(next)
})

router.delete("/:id", (req, res, next) => {
  return deleteStaff(req.user, req.params.id).then(t => successResponse(res, t)).catch(next)
})

export function initAdminStaffController(app) {
  app.use(`${ADMIN_URL}/staff`, ...userCompanyValid, router);
}
