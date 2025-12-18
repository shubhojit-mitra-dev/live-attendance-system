import express from 'express';

export const loginHandler = (req, res) => {
  const { email, password } = req.body;
  res.status(200).json({ email, password });
}

export const registerHandler = (req, res) => {
  const { email, password } = req.body;
  res.status(200).json({ email, password });
}

export const logoutHandler = (req, res) => {
  const { email, password } = req.body;
  res.status(200).json({ email, password });
}
