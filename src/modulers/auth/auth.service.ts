import bcrypt from "bcryptjs";
import { pool } from "../../Db";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../config";

const loginUserDb = async (payload: { email: string; password: string }) => {
  //check if user exist
  //check the password is correct
  //check the user status
  //if pass all then generate jwt token
  const { email, password } = payload;
  const user = await pool.query(
    `
        SELECT * FROM users WHERE email=$1`,
    [email],
  );
  if (user.rowCount === 0) {
    throw new Error("User not exist");
  }
  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invalid credentials");
  }
  if (!user.rows[0].is_active) {
    throw new Error("User is not active");
  }
  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };
  //accessToken is Token here 
  const accessToken = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: "1h",
  });
  const refreshToken = jwt.sign(jwtPayload, config.refresh_secret, {
    expiresIn: "10d",
  });
  return { accessToken, refreshToken, user: user.rows[0] };
};
const generateAccessToken = async (token: string) => {
  if (!token) {
    throw new Error("Unauthorized access!");
  }
  // jwt token verification from jsonwebtoken package. It takes two arguments: the token to verify and the secret key used to sign the token. If the token is valid, it returns the decoded payload. If the token is invalid or expired, it throws an error.
  const decode = jwt.verify(
    token as string,
    config.refresh_secret,
  ) as JwtPayload;
  // console.log(decode);
  // Is the token exists in the database
  const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    decode.email,
  ]);
  // console.log(user);
  if (user.rowCount === 0) {
    throw new Error("User not found!!");
  }
  // user actiuve or not
  if (!user.rows[0].is_active) {
    throw new Error("User is forbidden!!");
  }

  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };
  const accessToken = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: "1h",
  });
  return { accessToken };
};

export const authService = {
  loginUserDb,
  generateAccessToken,
};
