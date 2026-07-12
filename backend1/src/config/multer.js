import multer from "multer";
import fs from "fs";
import path from "path";

// Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const workspaceId = req.workspace._id;

    const uploadPath = path.join(
      process.cwd(),

      "uploads",

      workspaceId.toString(),
    );

    // Create Folder If Not Exists
    fs.mkdirSync(uploadPath, {
      recursive: true,
    });

    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);

    const fileName = Date.now() + extension;

    cb(null, fileName);
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(
      new Error("Only DOCX files are allowed."),

      false,
    );
  }

  cb(null, true);
};

// Upload Middleware
const upload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize: 20 * 1024 * 1024, // 20 MB
  },
});

export default upload;
