import {initAAAController} from "./aaa/index.js";
import {initUserController} from "./user/index.js";
import {initAdminController} from "./admin/index.js";

export const initController = (app) => {
  initAAAController(app)
  initUserController(app)
  initAdminController(app)
}
