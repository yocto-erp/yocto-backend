import {initUserModel} from "./user/index.js";

export const initModel = (sequelize) => ({
  ...initUserModel(sequelize)
});
