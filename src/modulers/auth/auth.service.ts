import bcrypt from "bcryptjs";
import { pool } from "../../Db";
import jwt from "jsonwebtoken";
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
  const accessToken = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: "1d",
  });
  return { accessToken, user: user.rows[0] };
};
export const authService = {
  loginUserDb,
};
