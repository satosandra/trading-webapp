"use client";

import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { LiaTimesSolid } from "react-icons/lia";
import Image from "next/image";
import { RiFolderUploadFill } from "react-icons/ri";
import { popup } from "@/hooks/custom-toast";

interface MultiImageUploadProps {
  value: (File | string)[];
  onChange: (files: (File | string)[]) => void;
  maxImages?: number;
  className?: string;
  disabled?: boolean;
}

export default function MultiImageUpload({
  value = [],
  onChange,
  maxImages = 5,
  className = "",
  disabled = false,
}: MultiImageUploadProps) {
  const handleFileSelect = (index: number, replace: boolean = false) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = !replace; // Allow multiple files unless replacing a single image

    input.onchange = (e) => {
      const files = Array.from((e.target as HTMLInputElement).files || []);
      if (files.length === 0) return;

      // Validate files
      const validFiles = files.filter((file) => {
        if (file.size > 10 * 1024 * 1024) {
          alert(
            `File "${file.name}" is too large. Size must be less than 10MB.`
          );
          return false;
        }
        if (!file.type.startsWith("image/")) {
          alert(
            `File "${file.name}" is not an image. Please select an image file.`
          );
          return false;
        }
        return true;
      });

      // Check if adding new files exceeds maxImages
      const remainingSlots =
        maxImages - (replace ? value.length - 1 : value.length);
      if (validFiles.length > remainingSlots) {
        popup.error(`You can only upload ${maxImages} images maximum`);
        return;
      }

      let newFiles = [...value];
      if (replace && index < newFiles.length) {
        // Replace existing image at index
        newFiles[index] = validFiles[0];
      } else {
        // Append new images
        newFiles = [...newFiles, ...validFiles];
      }
      onChange(newFiles);
    };

    input.click();
  };

  const handleRemoveImage = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index);
    onChange(newFiles);
  };

  const renderUploadSlot = (index: number) => {
    const hasImage = index < value.length;
    const item = hasImage ? value[index] : null;

    if (hasImage && item) {
      // Determine if item is a File or URL string
      const isFile = item instanceof File;
      const previewUrl = isFile ? URL.createObjectURL(item) : item;

      return (
        <div
          key={index}
          className="p-2 w-full h-[50px] flex gap-4 items-center rounded border border-solid bg-card dark:bg-foreground/10 border-green-500 overflow-hidden"
        >
          <div className="h-full w-auto aspect-square overflow-hidden">
            <Image
              height={36}
              width={36}
              key={isFile ? (item as File).name : `image-${index}`}
              src={previewUrl}
              alt={`Wedding image ${index + 1}`}
              className="w-full h-full object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm w-full">{(item as File).name}</p>
            {/* <p className="text-sm w-full">{(item as File).size}</p> */}
          </div>

          <div className="flex flex-col justify-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="link"
              className="text-content"
              onClick={() => handleRemoveImage(index)}
            >
              <LiaTimesSolid className="text-red-500 text-xl" />
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div
        key={index}
        className="p-4 w-full min-h-[130px] rounded-xl text-primary border border-dashed border-primary flex flex-col gap-2 items-center justify-center cursor-pointer hover:border-primary/80 hover:bg-primary/5 transition-colors"
        onClick={() => handleFileSelect(index, false)} // Allow multiple images
      >
        <RiFolderUploadFill className="text-6xl" />
        <Button
          variant={"outline"}
          type="button"
          className="text-xs border-foreground text-foreground rounded-full dark:border-foreground"
        >
          Browse files
        </Button>
      </div>
    );
  };

  // Show slots for existing images + 1 extra slot for adding new images, up to maxImages
  const slotsToShow = Math.min(value.length + 1, maxImages);

  return (
    <div className={cn("grid grid-cols-1 gap-4", className)}>
      {Array.from({ length: slotsToShow }, (_, index) =>
        renderUploadSlot(index)
      )}
    </div>
  );
}
