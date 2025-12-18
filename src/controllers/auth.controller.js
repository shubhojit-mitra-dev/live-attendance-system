import express from 'express';
import { Student } from '../models/student.schema.js';
import { Teacher } from '../models/teacher.schema.js';
import { hashPassword } from '../utils/hashPassword.js';

export const loginHandler = (req, res) => {
  const { email, password } = req.body;
  res.status(200).json({ email, password });
}

export const registerHandler = async (req, res) => {
  const { name, email, password, role } = req.body;
  if ( !name || !email || !password || !role ) {
    return res.status(400).json(
      { "success": false, 
        "error": "BAD REQUEST: missing field"
      }
    );
  }
  
  try {
    if (role === "STUDENT") {
      const userExists = await Student.findOne({ email });
      if (userExists) {
        return res.status(409).json({
          "success": false,
          "error": "CONFLICT: student already exists"
        });
      }

      const hashedPassword = await hashPassword(password);

      const student = new Student({
        name,
        email,
        password: hashedPassword,
      });

      await student.save();

      return res.status(201).json({
        "success": true,
        "data": { name, email },
        "message": "SUCCESS: user created"
      });

    } else if (role === "TEACHER") {
      const userExists = await Teacher.findOne({ email });
      if (userExists) {
        return res.status(409).json({
          "success": false,
          "error": "CONFLICT: teacher already exists"
        });
      }

      const hashedPassword = await hashPassword(password);

      const teacher = new Teacher({
        name,
        email,
        password: hashedPassword,
      });

      await teacher.save();

      return res.status(201).json({
        "success": true,
        "data": { name, email },
        "message": "SUCCESS: user created"
      });
    }
  } catch (error) {
    console.error(error.message);
  }

}

export const logoutHandler = (req, res) => {
  const { email, password } = req.body;
  res.status(200).json({ email, password });
}
