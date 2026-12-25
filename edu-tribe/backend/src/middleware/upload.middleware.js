import multer from "multer";
import path from "path";

// Vercel rejects request bodies over 4.5 MB, so keep PDFs safely below that.
export const MAX_PDF_BYTES = 4 * 1024 * 1024;

const fileFilter = (_req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();

  if (extension === ".pdf" && file.mimetype === "application/pdf") {
    return cb(null, true);
  }

  const error = new Error("Only PDF files are allowed.");
  error.statusCode = 400;
  cb(error);
};

export const uploadStudyMaterial = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: MAX_PDF_BYTES }
});
