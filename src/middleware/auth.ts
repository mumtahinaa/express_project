import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../Db";
import type { Role } from "../types";
// higher order function is a function that takes another function as an argument and returns a new function. In this case, the auth function takes an array of roles as an argument and returns a middleware function that checks if the user has the required role to access the route.

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // 1->check if token exist
      // 2->verify token
      // 3-> if the user exists
      // 4-> is the user status actve
      const token = req.headers.authorization;
      if (!token) {
        return res.status(401).json({
          succcess: false,
          message: "unauthorized access!",
        });
      }
      // jwt token verification from jsonwebtoken package. It takes two arguments: the token to verify and the secret key used to sign the token. If the token is valid, it returns the decoded payload. If the token is invalid or expired, it throws an error.
      const decode = jwt.verify(
        token as string,
        config.jwt_secret,
      ) as JwtPayload;
      // console.log(decode);
      // Is the token exists in the database
      const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [
        decode.email,
      ]);
      // console.log(user);
      if (user.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "user not found!!",
        });
      }
      // user actiuve or not
      if (!user.rows[0].is_active) {
        return res.status(403).json({
          success: false,
          message: "user is forbidden!!",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized access!!",
        });
      }
      
      // global namespace as req has no user
      req.user = decode;
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
