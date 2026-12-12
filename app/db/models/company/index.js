import Company from './company.js';
import CompanySchoolUpdate from './company-school-update.js';
import CompanyPerson from './company-person.js';
import CompanyShop from './company-shop.js';
import CompanyConfigure from './company-configure.js';
import CompanySchool from './company-school.js';


export const initCompanyModel = sequelize => ({
  Company: Company.init(sequelize),
  CompanySchoolUpdate: CompanySchoolUpdate.init(sequelize),
  CompanyPerson: CompanyPerson.init(sequelize),
  CompanyShop: CompanyShop.init(sequelize),
  CompanyConfigure: CompanyConfigure.init(sequelize),
  CompanySchool: CompanySchool.init(sequelize)
});
