import Material from "../models/Material.js";

// Add material (user or admin)
export const addMaterial = async (req, res) => {
    try {
      const { title, description, track, fileUrl, imageUrl, videoUrl } = req.body;
  
      if (!title || !track) {
        return res.status(400).json({ message: "Title and track are required" });
      }
  
      const material = await Material.create({
        title,
        description,
        track,
        fileUrl,
        imageUrl,
        videoUrl,
        uploadedBy: req.user._id,
      });
  
      res.status(201).json({ message: "Material added successfully", material });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
  
  // Update material (admin only)
  export const updateMaterial = async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, track, fileUrl, imageUrl, videoUrl } = req.body;
  
      const material = await Material.findById(id);
      if (!material) return res.status(404).json({ message: "Material not found" });
  
      if (title) material.title = title;
      if (description) material.description = description;
      if (track) material.track = track;
      if (fileUrl) material.fileUrl = fileUrl;
      if (imageUrl) material.imageUrl = imageUrl;
      if (videoUrl) material.videoUrl = videoUrl;
  
      await material.save();
      res.json({ message: "Material updated successfully", material });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
// Delete material (admin only)
export const deleteMaterial = async (req, res) => {
    try {
      const { id } = req.params;
      const material = await Material.findById(id);
      if (!material) return res.status(404).json({ message: "Material not found" });
  
      await material.deleteOne();
      res.json({ message: "Material deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
  // Get materials by track (user or admin)
export const getMaterialsByTrack = async (req, res) => {
    try {
      const { track } = req.params;
      const materials = await Material.find({ track });
      res.json(materials);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };