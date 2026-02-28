import User from "../models/User.js";
import { catchAsyncErrors } from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../middleware/error.js";

// Login and redirect to home
export const loginAndHome = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Please provide email and password", 400));
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  const isPasswordMatched = await user.comparePassword(password);
  if (!isPasswordMatched) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  const token = user.getJWTToken();
  
  // Set cookie and return home page data
  const options = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
  };

  res.status(200).cookie("token", token, options).json({
    success: true,
    message: "Login successful - Welcome to Home Page",
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email
    },
    token: token,
    homePage: {
      welcomeMessage: `Welcome back, ${user.firstName}!`,
      features: [
        "Generate AI-powered resumes",
        "Send messages to other users", 
        "Manage your profile",
        "View your resume history"
      ],
      quickActions: [
        {
          title: "Generate Resume",
          description: "Create a new resume with AI assistance",
          endpoint: "/api/v1/resume/generate"
        },
        {
          title: "Send Message", 
          description: "Send a message to another user",
          endpoint: "/api/v1/message/send"
        },
        {
          title: "View Profile",
          description: "View and edit your profile",
          endpoint: "/api/v1/user/me"
        }
      ],
      stats: {
        totalUsers: await User.countDocuments(),
        userJoinDate: user.createdAt
      }
    }
  });
});
