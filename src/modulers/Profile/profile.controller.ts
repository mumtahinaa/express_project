import { type Request, type Response } from "express";
import { profileService } from "./profile.service";

const createPorfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileintoDb(req.body);
    res.status(201).json({
      success: true,
      message: "Profile created",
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
export const profileController = {
  createPorfile,
};
