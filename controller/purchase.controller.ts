import { Request, Response, NextFunction } from "express";
import { Purchase } from "../model/purchase.model";


export const addPurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, rating, price, description, color, quantity } = req.body;

        const purchase = await Purchase.create({ name, rating, price, description, color, quantity });

        res.status(201).json(purchase);
    } catch (error: any) {
        console.error('Error in addPurchase:', error);
        next(error);
    }
};


export const getAllPurchases = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const purchases = await Purchase.findAll();
        res.json(purchases);
    } catch (error: any) {
        next(error);
    }
};


export const getOnePurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const purchase = await Purchase.findByPk(id);
        if (!purchase) {
            return res.status(404).json({ message: "Purchase not found" });
        }
        res.json(purchase);
    } catch (error: any) {
        next(error);
    }
};


export const returnPurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const purchase = await Purchase.findByPk(id);
        if (!purchase) {
            return res.status(404).json({ message: "Purchase not found" });
        }

        if (purchase.isReturned) {
            return res.status(400).json({ message: "Purchase already refunded" });
        }

        await purchase.update({ isReturned: true, returnDate: new Date() });

        res.json({ message: "Purchase refunded", purchase });
    } catch (error: any) {
        next(error);
    }
};