import { type Request, type Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";
const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserDb(req.body);

    const { refreshToken } = result;
    // server response theke cookie set kora browser e
    res.cookie("refreshToken", refreshToken, {
      secure: false, // http->false,(localhost er moddhe),http->true,(IN production)
      httpOnly: true, // prevent cross site scripting attack
      sameSite: "lax", //"none","strict","lax"->CSRF
      //maxAge ->for time set
      path: "/",
      domain: "localhost", //.example.com
    });

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User logged in successfullu",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};
const generateToken = async (req: Request, res: Response) => {
  try {
    // console.log(req.cookies.refreshToken);
    const result = await authService.generateAccessToken(
      req.cookies.refreshToken,
    );

    res.status(200).json({
      success: true,
      message: "Access Token generated",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};
export const authController = {
  loginUser,
  generateToken,
};
