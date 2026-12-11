import { v2 as cloudinary } from "cloudinary";

export function uploadStudentAvatar(buffer) {
  const configuration = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  };

  if (Object.values(configuration).some((value) => !value)) {
    const error = new Error("Cloudinary is not configured.");
    error.status = 503;
    throw error;
  }

  cloudinary.config(configuration);

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "student-avatars", resource_type: "image" },
      (error, result) => {
        if (error) {
          reject(error);
        } else if (!result?.secure_url) {
          reject(new Error("Cloudinary did not return an avatar URL."));
        } else {
          resolve(result.secure_url);
        }
      },
    );

    stream.end(buffer);
  });
}
