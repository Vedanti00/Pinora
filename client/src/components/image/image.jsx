import { IKImage } from "imagekitio-react";

const Image = ({ path, src, alt, className, w, h }) => {
  const isExternalUrl = path?.startsWith("http");

  if (isExternalUrl) {
    return <img src={path} alt={alt} className={className} loading="lazy" />;
  }

  return (
    <IKImage
      urlEndpoint={import.meta.env.VITE_URL_IK_ENDPOINT}
      path={path}
      src={src}
      transformation={
        w && h ? [{ width: Math.round(w), height: Math.round(h) }] : []
      }
      alt={alt}
      loading="lazy"
      className={className}
      lqip={{ active: true, quality: 20 }}
    />
  );
};

export default Image;
