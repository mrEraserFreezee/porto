import multer from "multer";
import cloudinary from "cloudinary";

cloudinary.v2.config({
  cloud_name: "CLOUD_NAME",
  api_key: "API_KEY",
  api_secret: "API_SECRET"
});

const storage = multer.memoryStorage();
export const upload = multer({ storage });

export const uploadImage = async (file) => {
  return new Promise((resolve, reject) => {
    cloudinary.v2.uploader.upload_stream(
      { folder: "bs-fashion" },
      (err, result) => {
        if (err) reject(err);
        resolve(result.secure_url);
      }
    ).end(file.buffer);
  });
};
