import ACLAction from "./acl-action.js";
import ACLGroup from "./acl-group.js";
import ACLGroupAction from "./acl-group-action.js";
import ACLGroupActionShop from "./acl-group-action-shop.js";
import ACLModule from "./acl-module.js";

export const initACLModel = (sequelize) => ({
  ACLAction: ACLAction.init(sequelize),
  ACLGroup: ACLGroup.init(sequelize),
  ACLGroupAction: ACLGroupAction.init(sequelize),
  ACLGroupActionShop: ACLGroupActionShop.init(sequelize),
  ACLModule: ACLModule.init(sequelize),
})
