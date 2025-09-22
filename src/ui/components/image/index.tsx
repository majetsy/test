import Image, { ImageProps } from "next/image";
import React from "react";

interface CustomImageProps extends ImageProps {
  src: string;
}

const FtsImage: React.FC<CustomImageProps> = ({ src, alt, ...props }) => {
  return (
    <Image
      alt={alt}
      priority
      src={"https://upload-web.toki.mn/file/image/" + src + "?l"}
      blurDataURL={"https://upload-web.toki.mn/file/image/" + src + "?xs"}
      {...props}
    />
  );
};

export default FtsImage;
