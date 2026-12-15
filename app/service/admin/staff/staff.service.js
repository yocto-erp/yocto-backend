import db from "../../../db/index.js";

export const listStaff = async (user, paging) => {
  return db.Staff.findAndCountAll({
    where: {
      companyId: user.companyId
    },
    ...paging
  })
}
