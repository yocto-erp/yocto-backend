import {badRequest} from "../error/ApiError.js";
import {jwtMiddleware} from "../service/aaa/passport.service.js";

/**
 * Check after token validate, check user has chose valid company
 *
 * @param req
 * @param res
 * @param next
 * @return {Promise<*>}
 */
export const userCompanyValid = [jwtMiddleware, async (req, res, next) => {
  const user = req.user;
  // console.log(user)
  if (user.companyId > 0) {
    return next();
  } else {
    throw badRequest('PERMISSION', 'user have no permission to do this action')
  }
}];
