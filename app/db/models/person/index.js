import Person from "./person.js";

export const initPersonModel = (sequelize)=>({
  Person: Person.init(sequelize)
})
