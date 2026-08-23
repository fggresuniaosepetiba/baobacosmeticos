export const assets = {
  logo: "/Assets/Images/baoba-logo.png",
  manifest: "/site.webmanifest",
  favicon: {
    ico: "/favicon.ico",
    png16: "/favicon-16x16.png",
    png32: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
    android192: "/Assets/Favicon/android-chrome-192x192.png",
    android512: "/Assets/Favicon/android-chrome-512x512.png",
  },
  photos: {
    hero: "/Assets/Images/photos/hero.jpg",
    coroaTrancas: "/Assets/Images/photos/coroa-trancas.jpg",
    coroaCacheo: "/Assets/Images/photos/coroa-cacheo.jpg",
    coroaBlackPower: "/Assets/Images/photos/coroa-black-power.jpg",
    baobaAvenida: "/Assets/Images/photos/baoba-avenida.jpg",
    baobaAtardecer: "/Assets/Images/photos/baoba-atardecer.jpg",
    ciencia: "/Assets/Images/photos/ciencia-laboratorio.jpg",
    universoHair: "/Assets/Images/photos/universo-hair.jpg",
    universoSkin: "/Assets/Images/photos/universo-skin.jpg",
    universoBody: "/Assets/Images/photos/universo-body.jpg",
    universoBeauty: "/Assets/Images/photos/universo-beauty.jpg",
  },
};

/**
 * FOTOS E ASSINATURAS OFICIAIS DOS FUNDADORES
 *
 * Fotos originais fornecidas pelos sócios:
 *   Public/Assets/Images/thayane-martins.png   (1023x1537)
 *   Public/Assets/Images/joao-ribeiro.jpeg     (922x1280)
 * Assinatura oficial de João (processada em dourado, fundo transparente):
 *   Public/Assets/Images/signatures/joao-assinatura-dourada.png
 * A assinatura da Thayane é simulada com tipografia manuscrita premium
 * até que um asset oficial seja disponibilizado.
 */
export const founderPhotos: Record<"joao" | "thayane", string> = {
  joao: "/Assets/Images/joao-ribeiro.jpeg",
  thayane: "/Assets/Images/thayane-martins.png",
};

export const founderSignatures: Record<"joao" | "thayane", string | null> = {
  joao: "/Assets/Images/signatures/joao-assinatura-dourada.png",
  thayane: null,
};
