import User from "./user.js";

export const initUserModel = (sequelize) => ({
  User: User.init(sequelize)
})
