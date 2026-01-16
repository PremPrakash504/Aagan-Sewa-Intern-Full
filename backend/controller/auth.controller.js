import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.connect.js";

export const authLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "email and password are required" });
    }

    const [user] = await db.query("SELECT* FROM users WHERE email=?", [email]);

    if (user.length == 0) {
      return res.status(400).json({ message: "user not available" });
    }
    const userData = user[0];

    // Comment 3: Verify provided password matches stored hashed password
    const isPasswordCorrect = await bcrypt.compare(password, userData.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invaild Credentails" });
    }
    // Comment 4: Sign JWT and set it as an httpOnly cookie for authentication
    const token = jwt.sign(
      {
        id: userData.user_id,
        email: userData.email,
        role: userData.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.EXPIRE }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: "Login Successful",
      user: {
        email: userData.email,
        id: userData.user_id,
        role: userData.role,
      },
    });
  } catch (error) {
    console.log(error);
  }
};
export const signout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "signout successfull" });
  } catch (error) {
    res.status(400).json({ message: "server error", error });
  }
};
export const addBranchManager = async (req, res) => {
  try {
    const { email, password, branch_id } = req.body;
    if (!email || !password || !branch_id) {
      return res.status.json({
        message: "Email,password, branch_id is required",
      });
    }
    const [branch] = await db.query("SELECT* FROM branch WHERE branch_id=?", [
      branch_id,
    ]);
    if (branch.length == 0) {
      return res.status(400).json({ message: "branch does not found" });
    }
    const [existingUser] = await db.query("SELECT*FROM users WHERE email=?", [
      email,
    ]);
    if (existingUser.length > 0) {
      return res.status(400).json({ message: "user already exists" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    await db.query(
      "INSERT INTO users (email,password,branch_id)VALUES(?,?,?)",
      [email, hashPassword, branch_id]
    );
    return res.status(200).json({ message: "Successfully added as manager" });
  } catch (error) {
    console.log("Internal server error", error);
  }
};
export const getBranchManager = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT
        u.user_id,
        u.email,
        u.role,
        u.created_at,
        b.branch_name,
        b.branch_id,
        d.district_id,
        d.district_name,
        p.province_id,
        p.province_name
      FROM users u
      LEFT JOIN branch b ON u.branch_id = b.branch_id
      LEFT JOIN district d ON b.district_id = d.district_id
      LEFT JOIN province p ON d.province_id = p.province_id
      WHERE u.role = 'branch_manager'
    `
    );
    return res
      .status(200)
      .json({ message: "Successfully retrived all users ", data: rows });
  } catch (error) {
    console.log("Internal Server error", error);
  }
};
export const verifyToken = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        res.clearCookie("token");
        return res.status(401).json({ message: "Token expired or invalid" });
      }
      res.status(200).json({
        message: "Token is valid",
        user: decoded,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};
export const deleteBranchManager = async (req, res) => {
  try {
    const { user_id } = req.params;

    const [user] = await db.query(
      "SELECT * FROM users WHERE user_id = ? AND role = 'branch_manager'",
      [user_id]
    );

    if (user.length === 0) {
      return res.status(404).json({ message: "Branch manager not found" });
    }

    await db.query("DELETE FROM users WHERE user_id = ?", [user_id]);

    res.status(200).json({
      message: "Branch manager deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};