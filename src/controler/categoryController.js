
import catmodelSchema from "../model/categoryModel.js"
import { cloudinary } from "../utiils/cloudnary.js";


export default async function addCategory(req, res, next) {
    try {
        const { category_name, category_title, category_meta } = req.body;

        // Multer (Cloudinary storage) se image milti hai
        if (!req.file) {
            return res.status(400).json({
                status: "failed",
                message: "Image file is required",
            });
        }

        // Yeh Cloudinary URL hai (already uploaded)
        const imageUrl = req.file.path;
        const url = await cloudinary.uploader.upload(imageUrl, {
            folder: "tst"
        })
        console.log("ur", url)
        const CatPayload = {
            category_name: String(category_name),
            category_title: String(category_title),
            category_image: String(imageUrl),
            category_meta: String(category_meta),
        };

        const Dbres = await catmodelSchema.create(CatPayload);

        if (Dbres) {
            res.json({
                status: "success",
                message: "Category added successfully",
                data: Dbres,
            });
        } else {
            res.json({
                status: "failed",
                message: "Failed to add category",
            });
        }
    } catch (err) {
        console.error("Error in addCategory:", err);
        res.status(500).json({
            status: "failed",
            message: "Error adding category",
            error: err.message,
        });
    }
}



export async function getCategory(req, res, next) {
    try {
        const getCat = await catmodelSchema.find()
        console.log(getCat)
        if (getCat) {
            res.json({
                status: "success",
                message: "success get Items is category",
                data: getCat
            })
        }

    } catch (err) {
        res.json({
            status: "failed",
            message: "Not get is Item Api category"
        })
    }
};
export async function categorDelete(req,res,next){
  try{
    const {id}= req.params
    const data = await catmodelSchema.deleteOne({},{id:id})
    if(data){
        res.json({
            status:"success",
            msg:"your data is delete",

        })

    }else{
        res.json({
            status:"failed",
            msg:"your data is not delete",
        })

    }
  }catch{
    res.json({
        status:"err",
        msg:"your Api is not work"
    })

  }
};
