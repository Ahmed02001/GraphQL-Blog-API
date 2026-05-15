import { promisify } from "util";
import jwt from "jsonwebtoken";
import cookie from "cookie";

/**
 * Checks the request cookies for a valid JWT token.
 * Extracted token is verified using the application's secret.
 * 
 * @param {Object} req - The HTTP request object from Apollo Server context.
 * @returns {Promise<Object>} The decoded token payload if valid, otherwise an empty object.
 */
export async function checkAuth(req) {
  try {
    const cookies = cookie.parse(req.headers.cookie || "");
    const token = cookies.token;
    if (!token) {
      return {};
    } else {
      var decoded = await promisify(jwt.verify)(token, process.env.SECRET);
      return decoded;
    }
  } catch (err) {
    return {};
  }
}
