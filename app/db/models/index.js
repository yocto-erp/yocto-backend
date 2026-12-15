import {initUserModel} from "./user/index.js";
import {initCompanyModel} from "./company/index.js";
import {initACLModel} from "./acl/index.js";
import {initStaffModel} from "./staff/index.js";
import {initPersonModel} from "./person/index.js";

export const initModel = (sequelize) => ({
  ...initACLModel(sequelize),
  ...initUserModel(sequelize),
  ...initCompanyModel(sequelize),
  ...initStaffModel(sequelize),
  ...initPersonModel(sequelize)
});
