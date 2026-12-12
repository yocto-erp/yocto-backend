import {initAAAController} from "./aaa/index.js";
import {initUserController} from "./user/index.js";

export const initController = (app) => {
  initAAAController(app)
  initUserController(app)
}
