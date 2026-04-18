import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  productImage: f({
    image: {
      maxFileSize: "8MB",
      maxFileCount: 6
    }
  })
    .middleware(async () => {
      return { uploadedBy: "mahadi-admin" };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return {
        uploadedBy: metadata.uploadedBy,
        url: file.ufsUrl
      };
    })
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
