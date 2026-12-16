import db from "../../../db/index.js";
import {USER_INVITE_STATUS} from "../../../db/models/user/user-company.js";
import {toPublicCompany, userInformation} from "../../aaa/auth/auth.common.js";
import {badRequest} from "../../../error/ApiError.js";
import {generateUserToken} from "../../aaa/jwt.service.js";

export const getListActiveCompany = async (user) => {
  const listCompanies = await db.UserCompany.findAll({
    where: {
      userId: user.id,
      inviteStatus: USER_INVITE_STATUS.CONFIRMED
    },
    include: [
      {model: db.Company, as: 'company'}
    ]
  })
  return listCompanies.map(t => toPublicCompany(t.company))
}

export const selectCompany = async (user, {id}) => {
  const existed = await db.UserCompany.findOne({
    where: {
      userId: user.id,
      inviteStatus: USER_INVITE_STATUS.CONFIRMED
    },
    include: [
      {
        model: db.Company, as: 'company', where: {
          id
        }
      }
    ]
  })
  if (!existed) {
    throw badRequest('company', 'Invalid company')
  }
  const {company, groupId} = existed;
  return {
    user: await userInformation(user, company, groupId), token: await generateUserToken({
      userId: user.id, companyId: company.id
    })
  }
}
