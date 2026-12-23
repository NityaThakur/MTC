// TEMPORARY IMAGES
// Later, download the images and replace their URLs with:
// "/images/filename.jpg"

const imageUrls = {
  11: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&auto=format&fit=crop",
  12: "https://images.unsplash.com/photo-1745147878224-2633491d3c07?w=600&auto=format&fit=crop",
  13: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1600&auto=format&fit=crop",
  14: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1600&auto=format&fit=crop",
  15: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&auto=format&fit=crop",

  21: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop",

  31: "https://images.unsplash.com/photo-1745147878224-2633491d3c07?w=600&auto=format&fit=crop",
  32: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&auto=format&fit=crop",
  33: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&auto=format&fit=crop",

  41: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop",
  42: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop",
  43: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&auto=format&fit=crop",
  44: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop",

  51: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&auto=format&fit=crop",
  52: "https://images.unsplash.com/photo-1745147878224-2633491d3c07?w=600&auto=format&fit=crop",
  53: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200&auto=format&fit=crop",
};

// Keep the existing function signature unchanged.
export const img = (tags, lock, w = 1600, h = 1000) => imageUrls[lock] || "";

export const slides = [
  {
    word: "expectations",
    tag: "Trusted deals",
    image: img("handshake,business", 11),
    alt: "Business handshake",
  },
  {
    word: "standards",
    tag: "Port and drayage",
    image: img("container,port", 12),
    alt: "Shipping containers at a port",
  },
  {
    word: "boundaries",
    tag: "Intermodal rail",
    image: img("freight,train", 13),
    alt: "Freight train",
  },
  {
    word: "limits",
    tag: "Over-the-road",
    image: img("semi,truck", 14),
    alt: "Semi truck on the road",
  },
  {
    word: "promises",
    tag: "Vetted carrier network",
    image: img("trucks,highway", 15),
    alt: "Trucks on a highway",
  },
];

export const aboutImage = {
  src: img("logistics,warehouse", 21, 1200, 1400),
  alt: "Logistics warehouse",
};

export const banners = {
  about: {
    src: img("port,cranes", 31, 1920, 900),
    alt: "Port with cranes",
  },
  services: {
    src: img("cargo,truck", 32, 1920, 900),
    alt: "Cargo truck",
  },
  contact: {
    src: img("logistics,office", 33, 1920, 900),
    alt: "Logistics office",
  },
};

export const processImages = [
  {
    src: img("laptop,office", 41, 1200, 1200),
    alt: "Requesting a quote",
  },
  {
    src: img("dispatch,logistics", 42, 1200, 1200),
    alt: "Planning and booking",
  },
  {
    src: img("truck,road", 43, 1200, 1200),
    alt: "Freight on the move",
  },
  {
    src: img("warehouse,delivery", 44, 1200, 1200),
    alt: "Delivery",
  },
];
