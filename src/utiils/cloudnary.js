import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import 'dotenv/config';

cloudinary.config({
  cloud_name: process.env.CloudName,
  api_key: process.env.CloudinaryApiKey,
  api_secret: process.env.CloudinarySecretKey
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "uploadsimages", // Cloudinary folder ka naam
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

export { cloudinary, storage };
