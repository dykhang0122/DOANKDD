import { useState } from "react";

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export default function ImageUploader({ onUploadComplete }) {
  const [uploadedImages, setUploadedImages] = useState([]);

  const openCloudinaryWidget = () => {
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: CLOUDINARY_CLOUD_NAME,
        uploadPreset: CLOUDINARY_UPLOAD_PRESET,
        multiple: true,
        maxFiles: 5,
        sources: ["local", "camera", "url"],
        resourceType: "image",
        folder: "uploads",
      },
      (error, result) => {
        if (!error && result && result.event === "success") {
          const newImage = result.info.secure_url;
          setUploadedImages((prev) => {
            const updated = [...prev, newImage];
            onUploadComplete(updated); // callback to parent
            return updated;
          });
        }
      }
    );
    widget.open();
  };

  return (
    <div>
      <button onClick={openCloudinaryWidget}>Tải lên tối đa 5 ảnh</button>
      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        {uploadedImages.map((url, idx) => (
          <img
            key={idx}
            src={url}
            style={{ height: "80px", borderRadius: "5px" }}
          />
        ))}
      </div>
    </div>
  );
}
