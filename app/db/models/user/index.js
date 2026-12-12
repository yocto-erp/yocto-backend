import User from "./user.js";
import UserCompany from "./user-company.js";

export const initUserModel = (sequelize) => ({
  User: User.init(sequelize),
  UserCompany: UserCompany.init(sequelize)
})
