import { siteConfig, type ImageKey } from "@/config/site-config";

/**
 * Resolve uma imagem do banco central e aplica parâmetros de otimização
 * do Unsplash (formato automático, qualidade e largura máxima de origem).
 * O Next/Image ainda faz o próprio resize responsivo em cima disso.
 */
export function getImage(key: ImageKey, width = 2000) {
  const image = siteConfig.images[key];
  const params = new URLSearchParams({
    q: "80",
    w: String(width),
    auto: "format",
    fit: "crop",
  });
  return {
    src: `${image.src}?${params.toString()}`,
    alt: image.alt,
  };
}
