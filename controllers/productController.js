import { createproduct, deleteproduct, getallproducts, getproduct, updateproduct } from "../services/productService.js"

export const getallProductsController = async (req, res) => {
    try {
        const products = await getallproducts();
            if (!products) {
      return res.status(500).json({ message: 'Error fetching products' });
    }
        return res.status(200).json(products);
    } catch (error) {
            return res.status(500).json({ message: 'Server error' });

    }
}

export const getProductbyId = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await getproduct(id);
        if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}

export const addProduct = async (req, res) => {
       console.log("BODY:", req.body); 
    try {
        const newproduct = await createproduct(req.body);
        if (newproduct.error) {
       return res.status(400).json({ error: newproduct.error });
      }
        return res.status(201).json(newproduct);
    } catch (error) {
            console.error("ADDPRODUCT ERROR:", error.message); // 🔍 PRINT ERROR

       return res.status(500).json({message:'error adding product'});
    }
}

export const updateProduct = async (req, res) => {
    const { id } = req.params;
       console.log("BODY:", req.body); 
    try {
        const updatedproduct = await updateproduct(id,req.body);
        if (updatedproduct.error) {
       return res.status(400).json({ error: updatedproduct.error });
      }
        return res.status(201).json(updatedproduct);
    } catch (error) {
            console.error("UPDATE ERROR:", error.message); // 🔍 PRINT ERROR

       return res.status(500).json({message:'error updating product'});
    }
}

//delete product
export const removeProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const deleteresponse = await deleteproduct(id);
        return res.status(200).json(deleteresponse);
    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}






