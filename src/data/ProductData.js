export const ProductData = [
  // ============================
  // ASUS - LAPTOP
  // ============================

  {
    id: 1,
    name: "ASUS ROG Strix G16",
    brand: "ASUS",
    category: "Gaming Laptop",

    imgs: [
      "https://i.pinimg.com/736x/9c/29/1f/9c291f1cd724a587c87cfca3bee139d7.jpg",
      "https://i.pinimg.com/236x/8d/00/b4/8d00b4d1e0184e348c27d267042acfd7.jpg",
      "https://i.pinimg.com/736x/3b/ae/53/3bae5356a56f6c1852e7b9baca8f47d4.jpg",
    ],

    description:
      "Powerful ASUS ROG gaming laptop designed for gaming, content creation, and demanding workloads.",

    price: 1500,
    originalprice: 1900,
    rating: 4.5,
    stock: 15,

    specifications: {
      processor: "Intel Core i7-14650HX",
      ram: "16GB DDR5",
      storage: "1TB NVMe SSD",
      gpu: "NVIDIA RTX 5060",
      display: "16 inch",
      resolution: "FHD+",
      refreshRate: "165Hz",
      operatingSystem: "Windows 11",
    },

    flashsale: true,
    bestseller: true,
  },

  {
    id: 2,
    name: "ASUS TUF Gaming A15",
    brand: "ASUS",
    category: "Gaming Laptop",

    imgs: [
      "https://i.pinimg.com/736x/9c/29/1f/9c291f1cd724a587c87cfca3bee139d7.jpg",
    ],

    description:
      "Durable ASUS gaming laptop with Ryzen processor and RTX graphics.",

    price: 1150,
    originalprice: 1350,
    rating: 4.4,
    stock: 22,

    specifications: {
      processor: "AMD Ryzen 7 7735HS",
      ram: "16GB DDR5",
      storage: "512GB NVMe SSD",
      gpu: "NVIDIA RTX 4060",
      display: "15.6 inch",
      resolution: "FHD",
      refreshRate: "144Hz",
      operatingSystem: "Windows 11",
    },

    flashsale: false,
    bestseller: true,
  },

  {
    id: 3,
    name: "ASUS Zenbook 14 OLED",
    brand: "ASUS",
    category: "Laptop",

    imgs: [
      "https://i.pinimg.com/736x/3b/ae/53/3bae5356a56f6c1852e7b9baca8f47d4.jpg",
    ],

    description:
      "Premium lightweight ASUS laptop with OLED display for productivity and business.",

    price: 1099,
    originalprice: 1299,
    rating: 4.7,
    stock: 18,

    specifications: {
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      gpu: "Intel Arc",
      display: "14 inch",
      resolution: "2.8K",
      refreshRate: "120Hz",
      operatingSystem: "Windows 11",
    },

    flashsale: true,
    bestseller: true,
  },

  // ============================
  // ASUS - MONITOR
  // ============================

  {
    id: 4,
    name: "ASUS TUF Gaming VG27AQ",
    brand: "ASUS",
    category: "Monitor",

    imgs: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
    ],

    description:
      "27-inch gaming monitor with high refresh rate and fast response time.",

    price: 349,
    originalprice: 429,
    rating: 4.6,
    stock: 30,

    specifications: {
      size: "27 inch",
      panel: "IPS",
      resolution: "2560 x 1440",
      refreshRate: "165Hz",
      responseTime: "1ms",
      adaptiveSync: "G-SYNC Compatible",
      ports: "HDMI / DisplayPort",
    },

    flashsale: true,
    bestseller: false,
  },

  // ============================
  // ASUS - MOUSE
  // ============================

  {
    id: 5,
    name: "ASUS ROG Gladius III",
    brand: "ASUS",
    category: "Gaming Mouse",

    imgs: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db",
    ],

    description:
      "High-performance wireless gaming mouse with ergonomic design.",

    price: 89,
    originalprice: 109,
    rating: 4.5,
    stock: 45,

    specifications: {
      connection: "Wireless / USB",
      dpi: "26000 DPI",
      buttons: "6",
      sensor: "ROG AimPoint",
      battery: "90 hours",
      weight: "79g",
    },

    flashsale: false,
    bestseller: true,
  },

  // ==================================================
  // SAMSUNG - SMARTPHONE
  // ==================================================

  {
    id: 6,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphone",

    imgs: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
    ],

    description:
      "Samsung flagship smartphone with advanced camera system and powerful performance.",

    price: 1199,
    originalprice: 1399,
    rating: 4.9,
    stock: 12,

    specifications: {
      processor: "Snapdragon 8 Elite",
      ram: "12GB",
      storage: "256GB",
      display: "6.9 inch",
      displayType: "Dynamic AMOLED 2X",
      refreshRate: "120Hz",
      camera: "200MP",
      battery: "5000mAh",
      operatingSystem: "Android",
    },

    flashsale: true,
    bestseller: true,
  },

  {
    id: 7,
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    category: "Smartphone",

    imgs: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97",
    ],

    description:
      "Compact Samsung flagship smartphone with excellent camera and performance.",

    price: 799,
    originalprice: 899,
    rating: 4.7,
    stock: 20,

    specifications: {
      processor: "Snapdragon 8 Elite",
      ram: "12GB",
      storage: "256GB",
      display: "6.2 inch",
      displayType: "Dynamic AMOLED 2X",
      refreshRate: "120Hz",
      camera: "50MP",
      battery: "4000mAh",
      operatingSystem: "Android",
    },

    flashsale: false,
    bestseller: true,
  },

  // ==================================================
  // SAMSUNG - TABLET
  // ==================================================

  {
    id: 8,
    name: "Samsung Galaxy Tab S10 Ultra",
    brand: "Samsung",
    category: "Tablet",

    imgs: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
    ],

    description:
      "Large premium Samsung tablet designed for productivity, entertainment, and creative work.",

    price: 999,
    originalprice: 1199,
    rating: 4.8,
    stock: 14,

    specifications: {
      processor: "MediaTek Dimensity",
      ram: "12GB",
      storage: "256GB",
      display: "14.6 inch",
      displayType: "Dynamic AMOLED 2X",
      refreshRate: "120Hz",
      battery: "11200mAh",
      stylus: "S Pen Included",
      operatingSystem: "Android",
    },

    flashsale: true,
    bestseller: false,
  },

  // ==================================================
  // SAMSUNG - MONITOR
  // ==================================================

  {
    id: 9,
    name: "Samsung Odyssey G7",
    brand: "Samsung",
    category: "Gaming Monitor",

    imgs: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
    ],

    description:
      "High-performance curved gaming monitor designed for competitive gaming.",

    price: 699,
    originalprice: 799,
    rating: 4.7,
    stock: 10,

    specifications: {
      size: "32 inch",
      panel: "VA",
      resolution: "2560 x 1440",
      refreshRate: "240Hz",
      responseTime: "1ms",
      curvature: "1000R",
      adaptiveSync: "FreeSync Premium Pro",
      ports: "HDMI / DisplayPort",
    },

    flashsale: true,
    bestseller: true,
  },

  // ==================================================
  // SAMSUNG - SMARTWATCH
  // ==================================================

  {
    id: 10,
    name: "Samsung Galaxy Watch",
    brand: "Samsung",
    category: "Smartwatch",

    imgs: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    ],

    description:
      "Smartwatch with fitness tracking, health features, notifications, and modern design.",

    price: 299,
    originalprice: 349,
    rating: 4.5,
    stock: 25,

    specifications: {
      display: "1.5 inch AMOLED",
      battery: "Up to 40 hours",
      connectivity: "Bluetooth / WiFi",
      gps: "Built-in GPS",
      waterResistance: "5ATM",
      operatingSystem: "Wear OS",
    },

    flashsale: false,
    bestseller: true,
  },

  // ==================================================
  // APPLE - IPHONE
  // ==================================================

  {
    id: 11,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "Smartphone",

    imgs: [
      "https://images.unsplash.com/photo-1592286927505-2fd9b2d7f7f4",
    ],

    description:
      "Premium Apple smartphone with Pro camera system, titanium design, and powerful A18 Pro chip.",

    price: 1199,
    originalprice: 1399,
    rating: 4.9,
    stock: 8,

    specifications: {
      processor: "Apple A18 Pro",
      ram: "8GB",
      storage: "256GB",
      display: "6.9 inch",
      displayType: "Super Retina XDR OLED",
      refreshRate: "120Hz",
      camera: "48MP Pro Camera System",
      battery: "4685mAh",
      operatingSystem: "iOS",
    },

    flashsale: true,
    bestseller: true,
  },

  {
    id: 12,
    name: "iPhone 16",
    brand: "Apple",
    category: "Smartphone",

    imgs: [
      "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68",
    ],

    description:
      "Modern iPhone with A18 chip, advanced camera system, and Super Retina XDR display.",

    price: 799,
    originalprice: 899,
    rating: 4.7,
    stock: 16,

    specifications: {
      processor: "Apple A18",
      ram: "8GB",
      storage: "128GB",
      display: "6.1 inch",
      displayType: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      camera: "48MP",
      battery: "3561mAh",
      operatingSystem: "iOS",
    },

    flashsale: false,
    bestseller: true,
  },

  // ==================================================
  // APPLE - MACBOOK
  // ==================================================

  {
    id: 13,
    name: "MacBook Pro 14 M4 Pro",
    brand: "Apple",
    category: "Laptop",

    imgs: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    ],

    description:
      "Professional MacBook Pro designed for developers, designers, video editors, and creators.",

    price: 1999,
    originalprice: 2299,
    rating: 4.9,
    stock: 7,

    specifications: {
      processor: "Apple M4 Pro",
      ram: "24GB",
      storage: "512GB SSD",
      gpu: "20-core GPU",
      display: "14.2 inch",
      displayType: "Liquid Retina XDR",
      resolution: "3024 x 1964",
      battery: "Up to 24 hours",
      operatingSystem: "macOS",
    },

    flashsale: true,
    bestseller: true,
  },

  {
    id: 14,
    name: "MacBook Air 15 M4",
    brand: "Apple",
    category: "Laptop",

    imgs: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    ],

    description:
      "Thin and lightweight MacBook Air with M4 chip, large Retina display, and long battery life.",

    price: 1299,
    originalprice: 1499,
    rating: 4.8,
    stock: 13,

    specifications: {
      processor: "Apple M4",
      ram: "16GB",
      storage: "256GB SSD",
      gpu: "10-core GPU",
      display: "15.3 inch",
      displayType: "Liquid Retina",
      resolution: "2880 x 1864",
      battery: "Up to 18 hours",
      operatingSystem: "macOS",
    },

    flashsale: false,
    bestseller: true,
  },

  // ==================================================
  // APPLE - IPAD
  // ==================================================

  {
    id: 15,
    name: "iPad Pro 13 M4",
    brand: "Apple",
    category: "Tablet",

    imgs: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
    ],

    description:
      "Powerful professional tablet with M4 chip and Ultra Retina XDR OLED display.",

    price: 1299,
    originalprice: 1499,
    rating: 4.9,
    stock: 11,

    specifications: {
      processor: "Apple M4",
      ram: "8GB",
      storage: "256GB",
      display: "13 inch",
      displayType: "Ultra Retina XDR OLED",
      refreshRate: "120Hz",
      camera: "12MP",
      battery: "Up to 10 hours",
      connectivity: "WiFi",
      stylus: "Apple Pencil Pro",
      operatingSystem: "iPadOS",
    },

    flashsale: true,
    bestseller: false,
  },

  // ==================================================
  // APPLE - AIRPODS
  // ==================================================

  {
    id: 16,
    name: "AirPods Pro",
    brand: "Apple",
    category: "Earbuds",

    imgs: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1",
    ],

    description:
      "Premium wireless earbuds with active noise cancellation and spatial audio.",

    price: 249,
    originalprice: 279,
    rating: 4.8,
    stock: 35,

    specifications: {
      connection: "Bluetooth",
      noiseCancellation: "Active Noise Cancellation",
      battery: "Up to 6 hours",
      charging: "USB-C",
      waterResistance: "IP54",
      audio: "Spatial Audio",
    },

    flashsale: true,
    bestseller: true,
  },

  // ==================================================
  // APPLE - WATCH
  // ==================================================

  {
    id: 17,
    name: "Apple Watch Series",
    brand: "Apple",
    category: "Smartwatch",

    imgs: [
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26",
    ],

    description:
      "Apple smartwatch with fitness tracking, notifications, health features, and seamless iPhone integration.",

    price: 399,
    originalprice: 449,
    rating: 4.7,
    stock: 19,

    specifications: {
      display: "AMOLED Retina",
      size: "45mm",
      connectivity: "GPS / Bluetooth",
      battery: "Up to 18 hours",
      waterResistance: "50m",
      sensors: "Heart Rate / Blood Oxygen",
      operatingSystem: "watchOS",
    },

    flashsale: false,
    bestseller: true,
  },
];