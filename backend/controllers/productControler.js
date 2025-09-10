import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";
// function for adding products
export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      image,
      categorie,
      subCategorie,
      size,
      bestSeller,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];
    //this line enables you to even add ones image even if it is specified four without bringing an error
    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    let imageUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );
    const productData = {
      name,
      description,
      categorie,
      subCategorie,
      price: Number(price),
      bestSeller: bestSeller === "true" ? true : false,
      size: JSON.parse(size),
      image: imageUrl,
      date: Date.now(),
    };
    const product = new productModel(productData);
    await product.save();
    return res.json({ success: true, message: "product added" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// function for listing products
export const listProduct = async (req, res) => {
  try {
    const product = await productModel.find({});
    return res.json({ success: true, product });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// function for removing products
export const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "product removed" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// function fro single product info
export const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
