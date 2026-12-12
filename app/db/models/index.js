import {initUserModel} from "./user/index.js";
import {initCompanyModel} from "./company/index.js";
import {initACLModel} from "./acl/index.js";

export const initModel = (sequelize) => ({
  ...initACLModel(sequelize),
  ...initUserModel(sequelize),
  ...initCompanyModel(sequelize)
});
