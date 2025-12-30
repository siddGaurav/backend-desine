import productmodel from "../model/ProductModel.js";
import 'dotenv/config';

export default async function addProduct(req, res, next) {
  try {
    const {
      product_name,
      cat_id,
      sub_cat_id,
      product_price,
      product_rating,
      product_stock,
      product_discount,
      product_title,
      product_meta,
      product_description
    } = req.body
    const uploadFiles = req.files;

    // const image = req.ImagePath


    const ProductCrontroler = {
      product_name: String(product_name),
      cat_id: String(cat_id),
      sub_cat_id: String(sub_cat_id),
      product_price: String(product_price),
      product_rating: String(product_rating),
      product_stock: String(product_stock),
      product_discoun: String(product_discount),
      product_image: uploadFiles.image1[0].filename,
      product_image_2: uploadFiles.image2[0].filename,
      product_title: String(product_title),
      product_meta: String(product_meta),
      product_description: String(product_description)
    }


    const ProductDbres = await productmodel.create(ProductCrontroler)
    // console.log(ProductDbres)

    if (ProductDbres) {
      res.json({
        status: "success",
        message: "picture upload multiple",
        data: ProductDbres.product_image
      })
    } else {
      res.json({
        status: "failed",
        message: "picture is not upload multiple",
        // data:ProductDbres.product_image
      })
    }
  } catch (err) {
    console.log(err);
    res.json({
      status: "failed",
      message: "picture is not upload multiple",
    })

  }
}



export async function getProduct(req, res, next) {
  try {
    const getProductDbres = await productmodel.find().limit(50);
    console.log(getProductDbres)
    if (getProductDbres) {

      const HOST = process.env.HOST;
      const resMap = getProductDbres.map(element => {
        element.product_image = `${HOST}${element.product_image}`
        element.product_image_2 = `${HOST}${element.product_image_2}`
        element.product_discoun = element.product_discoun + (element.product_discoun * 13 / 100)
        return element;
      });

      // const HOST = process.env.HOST;
      // const resMap = getProductDbres.map(ele => {
      //   ele.product_image = `${HOST}${ele.product_image}`;
      //   ele.product_image_2 = `${HOST}${ele.product_image_2}`;
      //   return ele;
      // })

      res.json({
        status: "success",
        message: "picture upload multiplerrrr",
        data: resMap

      })
    } else {
      res.json({
        status: "failed",
        message: "picture is not get upload multiple",

      })
    }
  } catch (err) {
    res.json({
      status: "failed",
      message: "picture is not get upload multiple",

    })
  }
}



export async function updateEmployee(request, response, next) {
  try {
    const { id } = request.params
    const data = request.body

    const query = {
      product_name: String(data.product_name),
      cat_id: Number(data.cat_id),
      sub_cat_id: Number(data.sub_cat_id),
      product_price: Number(data.product_price),
      product_rating: Number(data.product_rating),
      product_stock: Number(data.product_stock),
      product_discount: Number(data.product_discount),
      product_title: String(data.product_title),
      product_meta: String(data.product_meta),
      product_description: String(data.product_description)
    }



    const dbres = await productmodel.findOneAndUpdate({ _id: id }, { $set: { query } })

    console.log(dbres)

    if (dbres) {
      response.json({
        status: "success",
        message: "update your product"
      })
    } else {
      response.json({
        status: "failed",
        message: "update your failed product"
      })
    }

  } catch (err) {
    response.json({
      status: "failed",
      message: "update your failed API not work product"
    })
  }
}











export async function deleteProduct(request, response, next) {
  try {
    const { id } = request.params;
    const dbRes = await productmodel.deleteOne({ _id: id });
    if (dbRes) {
      response.json({
        status: "success",
        message: "delete successfully"

      })
    } else {
      response.json({
        status: "failed",
        message: "invalid detailes"
      })
    }
  } catch (err) {
    console.log(err);
    response.json({
      status: "failed",
      message: "invalid detailes"
    })
  }
}

export async function productDelete(req,res,next) {
  try{
    const {id}=req.params
    const data = await productmodel.deleteOne({id:id})
    if(data){
res.json({
  status:"success",
  msg:"your data s successfully delete",
  
})
    }else{
      res.json({
        status:"failed",
        msg:"your data is not work "
      })

    }
    
  }catch(err){
    res.json({
      status:"failed",
      msg:"your Api is not work ",
     err:err
    })

  }
}

