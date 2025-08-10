import { RequestHandler, Router } from "express";
import { contact } from "../controller/contact.controller";

const contactRouter = Router();

contactRouter.post('/contact', contact as RequestHandler)

export default contactRouter