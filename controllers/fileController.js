import multer from "multer";
import xlsx from "xlsx";
import File from "../models/File.js";

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
export const upload = multer({ storage });

// @desc Upload & parse Excel file
export const uploadExcel = async (req, res) => {
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet);

    const newFile = await File.create({
      user: req.user._id,
      fileName: req.file.originalname,
      data: jsonData,
    });

    res.json({ message: "File uploaded & parsed", file: newFile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Get user’s uploaded files
export const getUserFiles = async (req, res) => {
  try {
    const files = await File.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
