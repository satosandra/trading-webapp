import { apiUtils } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import { popup } from "../custom-toast";

interface UploadResponse {
  url: string;
  fileId: string;
}

export const useUploadImages = (
  uploadCallback: (data: UploadResponse) => void
) => {
  return useMutation({
    mutationFn: (formData: FormData) =>
      axios
        .post(`${process.env.NEXT_PUBLIC_IMAGEKIT_URL}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((res) => res.data)
        .catch((err) => {
          throw err?.response?.data;
        }),
    onMutate: () => {
      // toast.loading("Uploading image. Please wait...", { id: "upload" });
      popup.loading("Uploading image. Please wait...", {
        id: "upload",
      });
    },
    onSuccess: (data: UploadResponse) => {
      // console.log(data)
      // toast.dismiss("upload");
      popup.dismiss("upload");
      uploadCallback(data);
      // toast.success("Upload successful!");
      popup.success("Upload successful!");
    },
    onError: (err: any) => {
      // toast.dismiss("upload");
      popup.dismiss("upload");
      console.error(err);
      if (typeof err === "string") {
        // toast.error(err || "Failed to upload images");
        popup.error(err || "Failed to upload images");
      }
    },
  });
};

export const generateSignature = async () => {
  const response = await apiUtils
    .get<{
      token: string;
      signature: string;
      expire: number;
    }>("/imagekit-signature")
    .then((response) => response)
    .catch((err) => console.error(err));

  if (response) {
    console.log("Signature response:", response);

    return {
      token: response?.token,
      signature: response?.signature,
      expire: response?.expire?.toString(),
    };
  }

  // if (response) {
  //   return callback(response);
  // }

  // return callback(null);
};
