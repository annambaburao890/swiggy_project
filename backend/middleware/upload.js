const multer = require("multer");
const path = require("path");
const fs = require("fs");

function makeUploader(folder) {
  const destination = path.join(__dirname, "..", "uploads", folder);
  fs.mkdirSync(destination, { recursive: true });

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, destination),
    filename: (req, file, cb) => {
      const safeName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "-");
      cb(null, `${Date.now()}-${safeName}`);
    }
  });

  return multer({
    storage,
    limits: { fileSize: 3 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      const allowed = ["image/jpeg", "image/png", "image/webp"];
      if (!allowed.includes(file.mimetype)) return cb(new Error("Only JPG, PNG and WEBP images are allowed."));
      cb(null, true);
    }
  });
}

module.exports = {
  foodUpload: makeUploader("food"),
  firmUpload: makeUploader("firms")
};
