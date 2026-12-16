import db from "../../../db/index.js";
import {USER_INVITE_STATUS} from "../../../db/models/user/user-company.js";
import {USER_STATUS} from "../../../db/models/user/user.js";
import {badRequest} from "../../../error/ApiError.js";

const toPublicUser = user => ({
  email: user.email,
  displayName: user.displayName || '',
  avatarUrl: user.avatarUrl || '',
  id: user.id
})

export const toPublicCompany = company => ({
  name: company.name || '',
  id: company.id,
  publicId: company.publicId || '',
  remark: company.remark || ''
})

export const userInformation = async (user, company, groupId=null) => {
  const rs = toPublicUser(user)
  if (company) {
    rs.companyId = company.id;
    rs.company = toPublicCompany(company)
    if(groupId){
      rs.permissions = await buildGroupPermission(groupId)
    }
  }
  return rs;
}

export const buildGroupPermission = async (groupId) => {
  const permissions = await db.ACLGroupAction.findAll({
    where: {
      groupId
    }
  });
  const userPermission = {};
  permissions.forEach(perm => {
    const {actionId, type} = perm;
    if (!userPermission[`action${actionId}`]) {
      userPermission[`action${actionId}`] = {type: type};
    }
  });

  const shopPermissions = await db.ACLGroupActionShop.findAll({
    where: {
      groupId
    }
  });
  shopPermissions.forEach(perm => {
    const {actionId, shopId} = perm;
    userPermission[`action${actionId}`].shopId = shopId;
  });

  return userPermission;
};

/**
 * Using for check userId, companyId is invalid
 *  - user_company valid (status)
 *  - user valid
 *  - company valid
 * @param userId
 * @param companyId
 */
export const buildUserCompany = async ({userId, companyId}) => {
  const user = await db.User.findOne({
    where: {
      id: userId,
      status: USER_STATUS.ACTIVE
    }
  })
  if (!user) {
    throw badRequest('user', 'Not found any user')
  }
  const rs = toPublicUser(user)
  rs.companyId = companyId;
  rs.permissions = null
  if (companyId) {
    const userCompany = await db.UserCompany.findOne({
      where: {
        userId: userId,
        companyId: companyId,
        inviteStatus: USER_INVITE_STATUS.CONFIRMED
      },
      include: [{
        model: db.User, as: 'user', where: {
          status: USER_STATUS.ACTIVE
        }
      }, {
        model: db.Company, as: 'company'
      }]
    })
    if (!userCompany) {
      throw badRequest('user', 'Not found any company')
    }
    const {company, groupId} = userCompany;
    rs.company = toPublicCompany(company)
    if (groupId) {
      rs.permissions = await buildGroupPermission(groupId)
    }
  }

  return rs;
}

