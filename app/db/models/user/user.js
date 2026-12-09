import {DataTypes, Model} from "sequelize";

export const USER_STATUS = Object.freeze({
  ACTIVE: 1,
  BLOCKED: 2,
  INVITED: 3
});

export const USER_SEX = Object.freeze({
  MALE: 0,
  FEMALE: 1,
  OTHER: 2
});

export const USER_ORIGIN = Object.freeze({
  NORMAL: 1,
  SCHOOL: 2
});

export const USER_ATTR_VIEW = ['id', 'email', 'displayName'];

export default class User extends Model {
  static init(sequelize, opts) {
    return super.init(
      {
        id: {type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true},
        email: {type: DataTypes.STRING(100), unique: true},
        displayName: {type: DataTypes.STRING(250)},
        avatarId: {type: DataTypes.BIGINT},
        pwd: {type: DataTypes.STRING(256)},
        createdDate: {type: DataTypes.DATE},
        groupId: {type: DataTypes.INTEGER},
        origin: {type: DataTypes.INTEGER},
        email_active: {type: DataTypes.BOOLEAN},
        remark: {type: DataTypes.TEXT},
        status: {type: DataTypes.INTEGER},
        createdById: {type: DataTypes.BIGINT},
        personId: {type: DataTypes.BIGINT},
        lastLogin: {type: DataTypes.DATE}
      },
      {
        tableName: "user",
        modelName: "user",
        timestamps: false,
        sequelize, ...opts
      }
    );
  }
}
