import logoImg from "@/assets/brand/logo.jpeg";
import storefrontImg from "@/assets/brand/storefront.jpeg";

const PRODUCT_COUNT = 17;

const productImages: string[] = Array.from(
  { length: PRODUCT_COUNT },
  (_, i) => `/gallery/product-${i + 1}.jpeg`
);

export const images = {
  brand: {
    logo: logoImg,
    storefront: storefrontImg,
  },
  products: productImages,
};
