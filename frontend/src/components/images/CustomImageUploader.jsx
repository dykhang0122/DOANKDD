import { useRef, useState, useEffect } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const CLOUDINARY_URL = import.meta.env.VITE_CLOUDINARY_API;
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export default function CustomImageUploader({
  onUploadComplete,
  resetTrigger,
}) {
  const [previews, setPreviews] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  // ✅ Reset ảnh nếu có tín hiệu từ cha
  useEffect(() => {
    if (resetTrigger) {
      setPreviews([]);
    }
  }, [resetTrigger]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFiles = async (e) => {
    let files = Array.from(e.target.files);

    if (files.length > 5) {
      toast({
        title: "Giới hạn số lượng ảnh",
        description:
          "Chỉ được chọn tối đa 5 ảnh. Hệ thống sẽ lấy 5 ảnh đầu tiên.",
        variant: "warning",
      });
      files = files.slice(0, 5);
    }

    if (files.length === 0) return;

    setIsUploading(true);
    const newPreviews = [];
    let hasError = false;

    try {
      toast({
        title: "Đang tải ảnh lên",
        description: "Vui lòng đợi trong giây lát...",
        variant: "default",
      });

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        try {
          const res = await fetch(`${CLOUDINARY_URL}/${CLOUD_NAME}/upload`, {
            method: "POST",
            body: formData,
          });

          if (!res.ok) throw new Error("Upload failed");

          const data = await res.json();
          newPreviews.push(data.secure_url);
        } catch (err) {
          console.error("Lỗi upload:", err);
          hasError = true;
        }
      }

      if (hasError) {
        toast({
          title: "Tải ảnh thất bại",
          description:
            "Có lỗi xảy ra khi tải một số ảnh lên. Vui lòng thử lại.",
          variant: "destructive",
        });
      } else if (newPreviews.length > 0) {
        toast({
          title: "Tải ảnh thành công",
          description: `Đã tải lên ${newPreviews.length} ảnh thành công.`,
          variant: "default",
        });
      }
    } catch (error) {
      toast({
        title: "Lỗi",
        description:
          "Có lỗi xảy ra trong quá trình tải ảnh. Vui lòng thử lại sau.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      setPreviews(newPreviews);
      if (newPreviews.length > 0) {
        onUploadComplete && onUploadComplete(newPreviews);
      }
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        hidden
        multiple
        ref={fileInputRef}
        onChange={handleFiles}
      />

      <Button
        onClick={handleUploadClick}
        className="mb-4 flex gap-2 items-center"
        disabled={isUploading}
        variant={isUploading ? "outline" : "default"}
      >
        <UploadCloud
          className={`w-4 h-4 ${isUploading ? "animate-bounce" : ""}`}
        />
        {isUploading ? "Đang tải..." : "Tải ảnh lên"}
      </Button>

      {isUploading && (
        <div className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span>Đang tải ảnh lên, vui lòng chờ...</span>
        </div>
      )}

      <div className="flex gap-3 flex-wrap">
        {previews.map((url, idx) => (
          <img
            key={idx}
            src={url}
            alt={`Preview ${idx + 1}`}
            className="w-16 h-16 object-cover rounded-lg border shadow-sm hover:shadow-md transition-shadow"
          />
        ))}
      </div>
    </div>
  );
}
