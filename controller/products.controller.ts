import { Request, Response, NextFunction } from "express";
import Product from "../model/product.model";
import { Op } from "sequelize";

Product.sync({ force: false });

export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await Product.findAll();
        res.status(200).json(products);
    } catch (error: any) {
        next(error);
    }
};


export const addProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description, price, sales, category, image } = req.body;
        await Product.create({ name, description, price, sales, category, image });
        res.status(201).json({
            message: "Added product"
        });
    } catch (error: any) {
        next(error);
    }
};


export const getOneProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await Product.findByPk(+req.params.id as number);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error: any) {
        next(error);
    }
};


export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description, price, sales, category, image } = req.body;
        const product = await Product.findByPk(+req.params.id as number);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        product.update({ name, description, price, sales, category, image });

        res.status(200).json(product);
    } catch (error: any) {
        next(error);
    }
};


export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await Product.findByPk(+req.params.id as number);

        if (!product) {
            return res.status(404).json("Product not found");
        }

        await product.destroy();
        res.status(200).json({
            message: "Deleted product"
        });
    } catch (error: any) {
        next(error);
    }
};


export const bestSellingProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const bestSellingProducts = await Product.findAll({ order: [['sales', 'DESC']], limit: 5 });

        res.status(200).json({ bestSellingProducts });
    } catch (error: any) {
        next(error);
    }
}


export const getFlashSales = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const flashSales = await Product.findAll({
      where: {
        flashSales: {
          [Op.ne]: null,
        },
      },
    });
    res.status(200).json(flashSales);
  } catch (error: any) {
    next(error);
  }
};


export const addFlashSale = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    const { flashSales } = req.body;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.update({ flashSales });

    res.status(200).json(product);
  } catch (error: any) {
    next(error);
  }
};


export const updateFlashSale = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    const { flashSales } = req.body

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.update({ flashSales });

    res.status(200).json(product);
  } catch (error: any) {
    next(error);
  }
};


export const deleteFlashSales = async (req: Request, res: Response, next: NextFunction) => {
   try {
    const product = await Product.findByPk(+req.params.id as number);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.update({ flashSales: null });

    res.status(200).json({ message: "Flash saleы deleted" });
  } catch (error) {
    next(error);
  }
};