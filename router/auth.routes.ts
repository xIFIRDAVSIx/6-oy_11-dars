import { RequestHandler, Router } from 'express';
import { changePassword, login, logout, register, resendCode, verifyEmail } from '../controller/auth.controller';

const authRouter = Router();

authRouter.post('/register', register as RequestHandler)
authRouter.post('/verify', verifyEmail as RequestHandler)
authRouter.post('/resend_code', resendCode as RequestHandler)
authRouter.post('/change_password', changePassword as RequestHandler)
authRouter.post('/login', login as RequestHandler)
authRouter.post('/logout', logout as RequestHandler)

export default authRouter;