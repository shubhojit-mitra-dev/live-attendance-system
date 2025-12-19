import express from 'express';
import { loginHandler, signupHandler, logoutHandler, meHandler } from '../controllers/auth.controller.js';
import { extractToken } from '../middleware/auth.middleware.js';

const router = express.Router()

router.post('/login', loginHandler);
router.post('/signup', signupHandler);
router.post('/logout', logoutHandler);
router.get('/me', extractToken, meHandler);

export default router;
