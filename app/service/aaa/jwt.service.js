import fs from "fs";
import jwt from "jsonwebtoken";
import path from "path";
import {uuidv4} from '../../util/string.util';


const privateKeyPath = process.env.PRIVATE_KEY_PATH;

export const JWT_SECRET = fs.readFileSync(privateKeyPath, "utf-8");
const ALGO = "RS256";
export const getJWTExpiredToken = async () => {
  return Number(
    30
  );
};

const getJWTOption = async () => {
  const expiredTokenMinute = await getJWTExpiredToken();
  return {
    expiresIn: expiredTokenMinute * 60,
    algorithm: ALGO,
    jwtid: uuidv4()
  };
};

export const generateUserToken = async ({userId, companyId}) => {
  return jwt.sign(
    {
      id: userId,
      companyId
    },
    JWT_SECRET,
    await getJWTOption()
  );
};
