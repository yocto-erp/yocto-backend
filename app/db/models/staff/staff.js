import {DataTypes, Model} from "sequelize";

export const STAFF_STATUS = {
  WORKING: 1,
  PAUSE: 2,
  STOP: 3
}

export const STAFF_WORKING_TYPE = {
  FULL_TIME: 2,
  PART_TIME: 1
}

export const ID_TYPE = {
  NATIONAL_IDENTITY: 1,
  PASSPORT: 2
}

export default class Staff extends Model {
  static init(sequelize, opts) {
    return super.init(
      {
        id: {type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true},
        personId: {type: DataTypes.BIGINT},
        joinedDate: {type: DataTypes.DATE},
        status: {type: DataTypes.INTEGER},
        salary: {type: DataTypes.DECIMAL(10, 2)},
        workingType: {type: DataTypes.TINYINT},
        createdById: {type: DataTypes.INTEGER},
        createdDate: {type: DataTypes.DATE},
        companyId: {type: DataTypes.INTEGER},
        idType: {type: DataTypes.TINYINT},
        idNumber: {type: DataTypes.STRING(100)}
      },
      {
        tableName: "staff",
        modelName: "staff",
        timestamps: false,
        sequelize, ...opts
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Person, {foreignKey: "personId", as: "person"});
  }
}
