import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { userRoute } from "./modulers/users/user.route";
import { profileRoute } from "./modulers/Profile/profile.route";
import { authRoute } from "./modulers/auth/auth.route";

import logger from "./middleware/logger";
import globalErrorHandler from "./middleware/globalErrorHandler";
import cors from "cors";
import cookieParser from "cookie-parser";

const app: Application = express();
var corsOptions = {
  origin: ["http://localhost:9000"],
  optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
};

// app.use(cors()); //built-in middleware function in Express. It enables Cross-Origin Resource Sharing (CORS) for all routes and origins.
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json()); //built-in middleware function in Express. It parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.text()); //built-in middleware function in Express. It parses incoming requests with text payloads and is based on body-parser.
app.use(express.urlencoded({ extended: true })); //built-in middleware function in Express. It parses incoming requests with URL-encoded payloads and is based on body-parser.

app.use(logger); //custom middleware function in Express. It logs the request method, URL, and timestamp to a file named "logger.txt".

app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
  // res.send('Hello World!')
  // console.log(req);
  res.status(200).json({
    success: true,
    message: "This is a root route",
    author: "Mumu",
  });
});
// Global Error Handling Middleware
app.use(globalErrorHandler); //custom middleware function in Express. It handles errors that occur in the application and sends a JSON response with the error message and status code.

export default app;
