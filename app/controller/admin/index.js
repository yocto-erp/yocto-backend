import {initStaffController} from "./staff/index.js";

export const initAdminController = app => {
  initStaffController(app)
}
