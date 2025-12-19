import express from 'express';
import { User } from '../models/user.schema.js';
import { hashPassword, compareHash } from '../utils/hashPassword.js';
import { JWTSession } from '../utils/jwt.js';

export const loginHandler = async (req, res) => {
   const { email, password } = req.body;
   if ( !email || !password ) {
     return res.status(400).json(
       { "success": false,
         "error": "BAD REQUEST: missing field"
       }
     );
   }

   try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        "success": false,
        "error": "NOT FOUND: user not found"
      });
    }
    
    const isMatch = await compareHash(password, user.password);
    if (!isMatch) {
       return res.status(401).json({
         "success": false,
         "error": "UNAUTHORIZED: invalid password"
       });
     }
    
    const token = JWTSession(res, user._id, user.role);

    res.status(200).json({
      "success": true,
      "data": { token },
      "message": "SUCCESS: login successfull"
    });

   } catch (error) {
     console.error(error.message);
   }
 }

export const signupHandler = async (req, res) => {
  const { name, email, password, role } = req.body;
  if ( !name || !email || !password || !role ) {
    return res.status(400).json(
      { "success": false, 
        "error": "BAD REQUEST: missing field"
      }
    );
  }
  
  try {
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      return res.status(409).json({
        "success": false,
        "error": "CONFLICT: User already exists"
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await user.save();

    return res.status(201).json({
      "success": true,
      "data": { name, email, role },
      "message": "SUCCESS: user created"
    });
  } catch (error) {
    console.error(error.message);
  }
}

export const logoutHandler = (req, res) => {
  const token = req.cookies['token'];
  if (!token) {
    return res.status(401).json({
      "success": false,
      "error": "UNAUTHORIZED: user not logged in"
    });
  }

  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: 'strict'
  });

  return res.status(200).json({
    "success": true,
    "data": "User logged out successfully"
  });
}

export const meHandler = async (req, res) => {
  const { userId } = req.user;
  try {
    const user = await User.findOne({ _id: userId });
    console.log(user);
    return res.status(200).json({
      "success": true,
      "data": user
    })
  } catch (error) {
    console.error(error.message);
  }
}
