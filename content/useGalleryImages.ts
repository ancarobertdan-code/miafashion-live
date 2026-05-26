import { useListGalleryImages } from "@workspace/api-client-react";
import { images as defaultImages } from "./images";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
}

function objectPathToUrl(objectPath: string): string {
  if (objectPath.startsWith("/objects/")) {
    return `/api/storage${objectPath}`;
  }
  if (objectPath.startsWith("/gallery/")) {
    return objectPath;
  }
  return `/api${objectPath}`;
}

export function useGalleryImages(): {
  items: GalleryItem[];
  isLoading: boolean;
  isFromDb: boolean;
} {
  const { data, isLoading } = useListGalleryImages();

  if (data && data.length > 0) {
    // Only include images stored in persistent storage (/objects/) or static gallery (/gallery/).
    // Legacy /uploads/ paths pointed to ephemeral disk files that are lost after server restarts.
    const persistentRows = data.filter(
      (row) =>
        row.objectPath.startsWith("/objects/") ||
        row.objectPath.startsWith("/gallery/")
    );

    if (persistentRows.length > 0) {
      return {
        items: persistentRows.map((row) => ({
          id: row.id,
          src: objectPathToUrl(row.objectPath),
          alt: row.alt || "Rochie MIA FASHION",
        })),
        isLoading,
        isFromDb: true,
      };
    }
  }

  return {
    items: defaultImages.products.map((src, idx) => ({
      id: `bundled-${idx}`,
      src,
      alt: `Rochie MIA FASHION ${idx + 1}`,
    })),
    isLoading,
    isFromDb: false,
  };
}
