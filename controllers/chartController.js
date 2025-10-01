import File from "../models/File.js";

/**
 * @desc   Get chart data for a given file with selected X & Y axes
 * @route  POST /api/charts/data
 * @access Private
 */
export const getChartData = async (req, res) => {
  try {
    const { fileId, xAxis, yAxis } = req.body;
    if (!fileId || !xAxis || !yAxis) {
      return res
        .status(400)
        .json({ message: "fileId, xAxis, and yAxis are required" });
    }

    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    // Ensure user owns this file (or is admin)
    if (
      file.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const rawData = file.data;
    if (!rawData || rawData.length === 0) {
      return res
        .status(400)
        .json({ message: "No data available in this file" });
    }

    // Extract X & Y values
    const labels = rawData.map((row) => row[xAxis]);
    const values = rawData.map((row) => Number(row[yAxis]) || 0);

    res.json({
      fileId,
      xAxis,
      yAxis,
      labels,
      values,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc   Get all available columns (headers) for a file
 * @route  GET /api/charts/headers/:fileId
 * @access Private
 */
export const getFileHeaders = async (req, res) => {
  try {
    const { fileId } = req.params;
    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    if (
      file.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const headers =
      file.data && file.data.length > 0 ? Object.keys(file.data[0]) : [];
    res.json({ fileId, headers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
