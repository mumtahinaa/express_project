import bcrypt from "bcryptjs";
import { pool } from "../../Db";
import type { IUser } from "./user.interface";

const createUserIntoDb = async (payload: IUser) => {
  const { name, email, password, age, role } = payload;
  const hashPassword = await bcrypt.hash(password, 5);

  const result = await pool.query(
    `
    INSERT INTO users (name,email,password,age,role)
     VALUES
      ($1,$2,$3,$4,COALESCE($5,'user')) RETURNING *
    `,
    [name, email, hashPassword, age, role],
  );
  //   console.log(result);
  delete result.rows[0].password;
  return result;
};
const getAllUserfromDb = async () => {
  const result = await pool.query(
    `
    SELECT * FROM users
    `,
  );
  return result;
};
const getSingleUserfronDb = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users
    WHERE id=$1
    `,
    [id],
  );
  return result;
};
const updateSingleUsertoDb = async (payload: IUser, id: string) => {
  const { name, email, password, age, is_Active } = payload;
  const result = await pool.query(
    `
       UPDATE users
       SET
       name=COALESCE($1,name),
       email=COALESCE($2,email),
       password=COALESCE($3,password),
       age=COALESCE($4,age),
       is_Active=COALESCE($5,is_Active),
        updated_at= NOW()
       WHERE id=$6 RETURNING *


    `,
    [
      name ?? null,
      email ?? null,
      password ?? null,
      age ?? null,
      is_Active ?? null,
      id,
    ],
  );
  return result;
};
const deleteUserfromDb = async (id: string) => {
  const result = await pool.query(
    `
       DELETE FROM users
       WHERE id=$1


    `,
    [id],
  );
  return result;
};
export const userService = {
  createUserIntoDb,
  getAllUserfromDb,
  getSingleUserfronDb,
  updateSingleUsertoDb,
  deleteUserfromDb,
};
