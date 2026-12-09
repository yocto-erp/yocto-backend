import db from "../../../db/index.js";
import {badRequest} from "../../../error/ApiError.js";
import bcrypt from 'bcryptjs';

export const userInformation = user => {
  return {
    displayName: user.displayName,
    email: user.email
  }
}

export const emailLogin = async ({username, password}) => {
  const existed = await db.User.findOne({
    where: {
      email: username
    }
  })
  if (!existed) {
    throw badRequest('username', 'Invalid username or password')
  }
  if (!bcrypt.compareSync(password, existed.pwd)) {
    throw badRequest('username', 'Invalid username or password')
  }

  return {
    user: userInformation(existed), token: ''
  }
}

