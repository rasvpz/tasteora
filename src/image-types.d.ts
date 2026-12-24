declare module "*.jpeg" {
  const image: { src: string };
  export default image;
}

declare module "*.png" {
  const image: import("next/image").StaticImageData;
  export default image;
}
