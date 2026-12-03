import '../connection/dbconfig.js'
import userSchemaModel from '../model/userModel.js'
import jwt_auth from '../auth/auth.js'
import APIResponse from '../response/APIResponse.js';
import bcrypt from 'bcrypt';

export const saveUser = async (req, res) => {
  try {
    const { name, email, password, mobile, gender } = req.body;

    if (!name || !email || !password || !mobile || !gender) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await userSchemaModel.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(
      password.toString(),
      10
    );

    const newUser = new userSchemaModel({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      mobile,
      gender,
      role: "user",
      info: Date()
    });

    await newUser.save();

    return res.status(201).json({
      message: "Registration successful. Please login."
    });

  } catch (err) {
    console.log("REGISTRATION ERROR:", err);

    return res.status(500).json({
      message: "Registration failed"
    });
  }
};


//loginUser


export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userSchemaModel.findOne({ email });

    if (!user) {
      return res.status(200).json(
        new APIResponse(false, null, "User not found")
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(200).json(
        new APIResponse(false, null, "Invalid credentials")
      );
    }

    const token = jwt_auth.generatetoken(user._id);

    return res.status(200).json(
      new APIResponse(true, { user, token }, "Login Success")
    );

  } catch (err) {
    return res.status(500).json(
      new APIResponse(false, null, "Server error")
    );
  }
};



//fetchUserList

export var fetchUserList = async (req, res, next) => {
  try {
    var userlist = await userSchemaModel.find({
      _id: { $ne: req.user }
    });

    var len = userlist.length;

    if (len != 0) {
      res.status(200).json({
        status: true,
        user: userlist,
        message: "Record Found"
      });
    } else {
      res.status(200).json({
        status: false,
        Message: "Record Found"
      });
    }

  } catch (err) {
    
  }
};



//delete user

export var deleteUser = async (req, res, next) => {
  try {
    const userId = req.params._id;

    const result = await userSchemaModel.findByIdAndDelete(userId);

    if (!result) {
      return res
        .status(403)
        .json(new APIResponse(false, null, "User not found"));
    }

    return res
      .status(200)
      .json(new APIResponse(true, result, "User deleted successfully"));

  } catch (err) {
    return res
      .status(500)
      .json(new APIResponse(false, null, "Internal Server Error"));
  }
};

//editprofile
export const editprofile = async (req, res, next) => {
  try {
    var userid = req.params._id;
    var { name, email, mobile, gender } = req.body;

    var obj = {
      _id: userid,
      name: name,
      email: email,
      mobile: mobile,
      gender: gender
    };

    var user_detail = await userSchemaModel.findByIdAndUpdate(
      userid,
      obj,
      { new: true }
    );

    if (!user_detail) {
      res.status(200).json(
        new APIResponse(false, "user not found")
      );
    } else {
      res.status(200).json(
        new APIResponse(true, user_detail, "user found")
      );
    }

  } catch (err) {
    res.status(200).json(
      new APIResponse(false, "internal error")
    );
  }
};
