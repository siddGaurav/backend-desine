import SubCatDbres from "../model/SubCategoryModel.js"

export default async function addSubCategory(req, res, next) {
    try {
        const { sub_cat_title, cat_id, sub_cat_name, sub_cat_image, sub_cat_meta } = req.body

        const SubCatPayload = {

            sub_cat_title: String(sub_cat_title),
            cat_id: String(cat_id),
            sub_cat_name: String(sub_cat_name),
            sub_cat_image: String(sub_cat_image),
            sub_cat_meta: String(sub_cat_meta)
        }

        const SubDbres = await SubCatDbres.create(SubCatPayload)
        console.log(SubDbres);
        if(SubDbres) {
            res.json({
                statas: "success",
                message: "sub cateogry add",
            })
        }

        next();

    } catch (err) {
        res.json({
            status: "failed",
            err: err
        })

    }
}


export async function getSubCategory(req, res, next) {
    try {
        const Dbres = await SubCatDbres.find();
        console.log(Dbres);

    } catch (err) {

    }
}


export async function searchcat(request, responce, next) {
    try {

        const { id } = request.params
        const dbres = await SubCatDbres.find({ cat_id: id }, {})
        if(dbres){
            responce.json({
                status:"success",
                message:"data sub category search",
                data:dbres
            })
        }

    } catch (err) {

        responce.json({
            statu:"failed",
            message:"data is not search"
        })
    }

}