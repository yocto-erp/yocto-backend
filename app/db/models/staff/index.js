import Staff from "./staff.js";

export const initStaffModel = (sequelize)=>({
  Staff: Staff.init(sequelize)
})
