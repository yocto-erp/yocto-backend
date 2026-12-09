import Sequelize, {DataTypes} from "sequelize";
import {dbLog} from "../config/winston.js";
import {initModel} from "./models/index.js";
import {hasText} from "../util/string.util.js";
import * as fs from "node:fs";

const opts = {
  host: process.env.DB_HOST || "127.0.0.1",
  dialect: "mysql",
  pool: {
    max: Number(process.env.DB_POOL_MAX || 200),
    min: Number(process.env.DB_POOL_MIN || 10),
    acquire: 30000,
    idle: 10000
  },
  port: process.env.DB_PORT,
  benchmark: true,
  logging: (str, time) => {
    if (process.env.DB_LOG === "1") {
      dbLog.info(`${str} - ${time}ms`);
    }
  },
  dialectOptions: {
    decimalNumbers: true,
    allowPublicKeyRetrieval: true
  }
};

if (process.env.DB_SSL && hasText(process.env.DB_SSL)) {
  opts.dialectOptions.ssl = {
    ca: fs.readFileSync(process.env.DB_SSL, "utf8")
  };
}

dbLog.info(`Connect DB with Options: ${JSON.stringify(opts)}`);

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  opts
);

DataTypes.DATE.prototype._stringify = function _stringify(date, options) {
  return this._applyTimezone(date, options).format('YYYY-MM-DD HH:mm:ss.SSS');
};

const models = initModel(sequelize);

Object.values(models)
  .filter((model) => typeof model.associate === "function")
  .forEach((model) => model.associate(models));

models.sequelize = sequelize;
models.Sequelize = Sequelize;

export default models;
