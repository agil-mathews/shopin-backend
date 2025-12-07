import Product from "../models/product_model.js";
import CustomResponse from "../utils/customresponse.js";

export const getallproducts = async () => {
    try {
        const products = await Product.find();
        return new CustomResponse()
        .statusCode(200)
        .data(products)
        .message("Products fetched successfully")
        .response(res);

    } catch (error) {
        
        console.log(error);
         return {error: error.message};
    }
}

export const getproduct = async (id) => {
    try {
        const product = await Product.findById(id);
        return new CustomResponse()
        .statusCode(200)
        .data(product)
        .message("Product fetched successfully")
        .response(res);

    } catch (error) {
        
        console.log(error);
         return {error: error.message};
    }
}

//create product
export const createproduct = async (product) => {
    try {
        const newproduct = await Product.create(product);
        return new CustomResponse()
        .statusCode(201)
        .data(newproduct)
        .message("Product created successfully")
        .response(res);

    } catch (error) {
        
        console.log(error);
         return {error: error.message};
    }
}

//update product
export const updateproduct = async (id, product) => {
    try {
        const updatedproduct = await Product.findByIdAndUpdate(id, product, {new: true});
        return new CustomResponse()
        .statusCode(200)
        .data(updatedproduct)
        .message("Product updated successfully")
        .response(res);

    } catch (error) {
        
        console.log(error);
         return {error: error.message};
    }
}

//delete product
export const deleteproduct = async (id) => {
    try {
        const deletedproduct = await Product.findByIdAndDelete(id);
        return new CustomResponse()
        .statusCode(200)
        .data(deletedproduct)
        .message("Product deleted successfully")
        .response(res);

    } catch (error) {
        
        console.log(error);
         return {error: error.message};
    }
}