import db from "../../../db/index.js";

export const listStaff = async (user, paging) => {
  return db.Staff.findAndCountAll({
    where: {
      companyId: user.companyId
    },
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
