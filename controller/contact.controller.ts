import { Request, Response, NextFunction } from 'express';
import Contact from '../model/contact.model';

Contact.sync({ force: false });

export const contact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { username, email, telephone, message } = req.body;
        const contact = await Contact.findOne({ where: { email } });

        if (contact) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        await Contact.create({ username, email, telephone, message });

        res.status(200).json({ message: 'Message sent' });
    } catch (error: any) {
        next(error);
    }
}