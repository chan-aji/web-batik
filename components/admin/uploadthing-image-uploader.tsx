"use client";

import { ChangeEvent, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";

import { useUploadThing } from "@/lib/uploadthing";

type UploadthingImageUploaderProps = {
  title: string;
  helperText: string;
  multiple?: boolean;
  disabled?: boolean;
  onUploaded: (urls: string[]) => void;
};

const acceptedImageTypes = "image/jpeg,image/jpg,image/png,image/webp";

function getUploadedUrl(file: unknown) {
  const uploadedFile = file as { ufsUrl?: string; url?: string };
  return uploadedFile.ufsUrl || uploadedFile.url || "";
}

export function UploadthingImageUploader({
  title,
  helperText,
  multiple = false,
  disabled = false,
  onUploaded
}: UploadthingImageUploaderProps) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");

  const { startUpload, isUploading } = useUploadThing("productImage", {
    uploadProgressGranularity: "fine",
    onUploadBegin: () => {
      setStatus("Mengunggah gambar...");
      setProgress(0);
    },
    onUploadProgress: (value) => {
      setProgress(value);
    },
    onClientUploadComplete: (files) => {
      const urls = files.map(getUploadedUrl).filter(Boolean);
      onUploaded(urls);
      setStatus(urls.length > 0 ? "Upload selesai." : "Upload selesai, tetapi URL gambar tidak ditemukan.");
      setProgress(100);
    },
    onUploadError: (error) => {
      setStatus(error.message || "Upload gambar gagal. Silakan coba lagi.");
      setProgress(0);
    }
  });

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    await startUpload(multiple ? files : files.slice(0, 1));
    event.target.value = "";
  };

  const isDisabled = disabled || isUploading;

  return (
    <label
      className={`admin-upload-box cursor-pointer transition ${
        isDisabled ? "pointer-events-none opacity-70" : "hover:border-[color:var(--admin-maroon)]"
      }`}
    >
      {isUploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
      <span>{isUploading ? "Mengunggah..." : title}</span>
      <small>{helperText}</small>

      {status ? (
        <small className="font-medium text-[color:var(--admin-maroon)]">
          {status}
          {isUploading ? ` ${progress}%` : ""}
        </small>
      ) : null}

      {isUploading ? (
        <span className="h-1.5 w-full overflow-hidden rounded-full bg-[color:var(--admin-line)]">
          <span
            className="block h-full rounded-full bg-[color:var(--admin-maroon)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </span>
      ) : null}

      <input
        type="file"
        multiple={multiple}
        accept={acceptedImageTypes}
        disabled={isDisabled}
        onChange={handleUpload}
      />
    </label>
  );
}
