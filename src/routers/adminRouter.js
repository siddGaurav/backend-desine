import express from 'express';
import addCategory, { getCategory } from '../controler/categoryController.js';
import addSubCategory, { getSubCategory, searchcat } from '../controler/addSubCategory.js';
import addProduct, { deleteProduct, getProduct, updateEmployee } from '../controler/addProduct.js';
import upload from '../../middleware/uploadmiddleware.js';
// import authmiddleware from '../../middleware/Authmiddleware.js';
const productRouter = express.Router();
// adminPanel.use(authmiddleware)

productRouter.post('/addCategory', upload.single("images"), addCategory)
productRouter.get('/getCategory', getCategory)

productRouter.post('/addSubCategory', addSubCategory)
productRouter.get('/addSubCategory', getSubCategory)

productRouter.get('/subSearch/:id',searchcat)






productRouter.post('/addProduct', upload.fields([{ name: "image1" }, { name: "image2" }]), addProduct) // upload.fields([{}])
productRouter.get('/getProduct', getProduct)


productRouter.put("/:id", updateEmployee)
productRouter.delete("/:id", deleteProduct);


export default productRouter;