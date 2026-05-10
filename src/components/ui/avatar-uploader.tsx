import * as React from "react";
import Cropper from "react-easy-crop";
import { Loader2 } from "lucide-react";
import { Modal } from "./modal";
import { Button } from "./button";

export interface AvatarUploaderProps {
  children: React.ReactNode;
  onUpload: (file: File) => Promise<{ success: boolean; error?: string }>;
  aspect?: number;
  maxSizeMB?: number;
}

const getCroppedImg = async (imageSrc: string, pixelCrop: any): Promise<File> => {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.addEventListener("load", () => resolve(img));
    img.addEventListener("error", (err) => reject(err));
    img.src = imageSrc;
  });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("No 2d context");
  }

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Canvas is empty"));
        return;
      }
      const file = new File([blob], "avatar.jpg", { type: "image/jpeg" });
      resolve(file);
    }, "image/jpeg");
  });
};

export function AvatarUploader({
  children,
  onUpload,
  aspect = 1,
  maxSizeMB = 5,
}: AvatarUploaderProps) {
  const [open, setOpen] = React.useState(false);
  const [imageSrc, setImageSrc] = React.useState<string | null>(null);
  const [crop, setCrop] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = React.useState<any>(null);
  const [isUploading, setIsUploading] = React.useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.size > maxSizeMB * 1024 * 1024) {
        alert(`File too large. Maximum size is ${maxSizeMB}MB.`);
        return;
      }
      const reader = new FileReader();
      reader.addEventListener("load", () => setImageSrc(reader.result?.toString() || null));
      reader.readAsDataURL(file);
      setOpen(true);
    }
    // reset input so the same file can be selected again
    e.target.value = "";
  };

  const onCropComplete = React.useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleUpload = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    try {
      setIsUploading(true);
      const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels);
      const res = await onUpload(croppedFile);
      if (res.success) {
        setOpen(false);
        setImageSrc(null);
      } else {
        alert(res.error || "Upload failed");
      }
    } catch (e) {
      console.error(e);
      alert("Error cropping image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleOpenChange = (val: boolean) => {
    if (isUploading) return;
    setOpen(val);
    if (!val) {
      setImageSrc(null);
    }
  };

  return (
    <>
      <div onClick={() => fileInputRef.current?.click()}>
         {children}
      </div>
      <input
        type="file"
        ref={fileInputRef}
        accept="image/jpeg, image/png, image/webp"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      
      <Modal open={open} onOpenChange={handleOpenChange} title="Upload Profile Photo" className="max-w-[400px]">
        {imageSrc && (
          <div className="space-y-4">
            <div className={`relative w-full h-[300px] bg-bg-primary rounded-xl overflow-hidden ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={aspect}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            
            <div className="flex justify-end gap-3 !mt-6">
              <Button variant="ghost" disabled={isUploading} onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleUpload} disabled={isUploading} className="bg-accent-primary text-[#1E1B4B] hover:bg-accent-primary/90">
                {isUploading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading...</> : 'Update'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
