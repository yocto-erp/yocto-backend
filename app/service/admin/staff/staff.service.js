import db from "../../../db/index.js";
import {badRequest} from "../../../error/ApiError.js";

export const listStaff = async (user, paging) => {
  return db.Staff.findAndCountAll({
    where: {
      companyId: user.companyId
    },
    include: [{
      model: db.Person, as: 'person'
    }],
    ...paging
  })
}

export const createStaff = async (user, form) => {
  const transaction = await db.sequelize.transaction();
  const nameInfos = form.fullName.split(' ');
  try {
    const staff = await db.Staff.create({
      joinedDate: form.joinedDate ? new Date(form.joinedDate) : null,
      status: form.status,
      salary: form.salary,
      workingType: form.workingType,
      createdById: user.id,
      createdDate: new Date(),
      companyId: user.companyId,
      idType: form.idType,
      idNumber: form.idNumber,
      person: {
        firstName: nameInfos[0] || '',
        lastName: nameInfos[1] || '',
        gsm: form.gsm,
        email: form.email,
        address: form.address,
        birthday: new Date(form.birthday),
        sex: form.gender,
        createdById: user.id,
        createdDate: new Date(),
        remark: form.remark,
        fullName: form.fullName
      }
    }, {
      transaction,
      include: [
        {model: db.Person, as: 'person'}
      ]
    })
    await transaction.commit();
    return {
      id: staff.id
    }
  } catch (e) {
    await transaction.rollback();
    throw e;
  }
}

export const getStaff = async (user, id) => {
  const existed = await db.Staff.findOne({
    where: {
      id,
      companyId: user.companyId
    },
    include: [
      {model: db.Person, as: 'person'}
    ]
  })
  if (!existed) {
    throw badRequest('staff', 'Not found')
  }
  return {
    fullName: existed.person.fullName,
    gender: existed.person.sex,
    gsm: existed.person.gsm,
    email: existed.person.email,
    birthday: existed.person.birthday,
    status: existed.status,
    workingType: existed.workingType,
    salary: existed.salary
  }
}

export const deleteStaff = async (user, id) => {
  const existed = await db.Staff.findOne({
    where: {
      id
      , companyId: user.companyId
    }
  })
  if (!existed) {
    throw badRequest('staff', "not found staff")
  }
  const transaction = await db.sequelize.transaction();
  try {
    await db.Person.destroy({
      where: {
        id: existed.personId
      },
      transaction
    })
    await existed.destroy({transaction})
    await transaction.commit();
    return existed;
  } catch (e) {
    await transaction.rollback();
    throw e;
  }
}
