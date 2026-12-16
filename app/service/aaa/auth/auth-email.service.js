import db from "../../../db/index.js";
import {badRequest} from "../../../error/ApiError.js";
import bcrypt from 'bcryptjs';
import {generateUserToken} from "../jwt.service.js";
import {userInformation} from "./auth.common.js";
import {USER_INVITE_STATUS} from "../../../db/models/user/user-company.js";

export const emailLogin = async ({email, password, lastCompanyId}) => {
  const existed = await db.User.findOne({
    where: {
      email
    }
  })
  if (!existed) {
    throw badRequest('username', 'Invalid username or password')
  }
  if (!bcrypt.compareSync(password, existed.pwd)) {
    throw badRequest('username', 'Invalid username or password')
  }

  let company = null;
  let groupId = null;
  const activeCompanies = await db.UserCompany.findAll({
    where: {
      userId: existed.id,
      inviteStatus: USER_INVITE_STATUS.CONFIRMED
    },
    include: [
      {model: db.Company, as: 'company'}
    ]
  });
  if (activeCompanies.length === 0) {
    throw badRequest('username', 'User not belong or own any company, please contact admin.')
  } else if (activeCompanies.length === 1) {
    company = activeCompanies[0].company;
    groupId = activeCompanies[0].groupId;
  } else {
    for (let i = 0; i < activeCompanies.length; i += 1) {
      if (activeCompanies[i].companyId === Number(lastCompanyId)) {
        company = activeCompanies[i].company;
        groupId = activeCompanies[i].groupId;
      }
    }
  }

  return {
    user: await userInformation(existed, company, groupId), token: await generateUserToken({
      userId: existed.id, companyId: company?.id || 0
    })
  }
}

