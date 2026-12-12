import passportJWT from 'passport-jwt';
import passport from "passport";
import {appLog} from '../../config/winston.js';
import {JWT_SECRET} from './jwt.service.js';
import {buildUserCompany} from "./auth/auth.common.js";


const JWTStrategy = passportJWT.Strategy;
const ExtractJWT = passportJWT.ExtractJwt;

export const initPassport = () => {
  passport.use(new JWTStrategy({
      jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
      secretOrKey: JWT_SECRET,
      ignoreExpiration: true,
      maxAge: '1d'
    },
    async (jwtPayload, cb) => {
      appLog.info(`User logged in: ${JSON.stringify(jwtPayload)}`);
      const {id: userId, companyId, jti} = jwtPayload;
      const resp = await buildUserCompany({
        userId, companyId
      });
      return cb(null, resp);
    }
  ));
}

export const jwtMiddleware = passport.authenticate('jwt', {session: false});
