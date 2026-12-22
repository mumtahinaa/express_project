import { type Request, type Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  //  console.log(req.body);
  // const body = req.body;
  try {
    const result = await userService.createUserIntoDb(req.body);
    res.status(201).json({
      success: true,
      message: "User created",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getAllUser = async (req: Request, res: Response) => {
  // const body = req.body;
  // console.log("from controller", req.user);
  try {
    console.log("from controller", req.user);
    const result = await userService.getAllUserfromDb();
    res.status(200).json({
      success: true,
      message: "User is retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  //  console.log(req.body);
  // const body = req.body;
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserfronDb(id as string);
    console.log(result);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User is retrieved successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const updateSingleUser = async (req: Request, res: Response) => {
  //  console.log(req.body);
  // const body = req.body;
  try {
    const { id } = req.params;
    const result = await userService.updateSingleUsertoDb(
      req.body,
      id as string,
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User is updatd successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};
const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserfromDb(id as string);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User is deleted",
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};
export const userController = {
  createUser,
  getAllUser,
  getSingleUser,
  updateSingleUser,
  deleteUser,
};
