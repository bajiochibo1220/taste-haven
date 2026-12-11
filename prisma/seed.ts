import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();

// Placeholder prices (KES): edit in Admin > Products. Images live in /public/images.
const products = [
  {
    "name": "Cinnamon Roll",
    "description": "Soft, iced cinnamon roll.",
    "price": 250,
    "imageUrl": "/images/products/cinnamon-roll.jpg",
    "category": "Pastries"
  },
  {
    "name": "Chocolate Cream Cake (slice)",
    "description": "Moist chocolate cake with whipped cocoa cream.",
    "price": 300,
    "imageUrl": "/images/products/chocolate-cream-cake.jpg",
    "category": "Cakes"
  },
  {
    "name": "Butter Croissant",
    "description": "Flaky, golden and freshly baked.",
    "price": 200,
    "imageUrl": "/images/products/butter-croissant.jpg",
    "category": "Pastries"
  },
  {
    "name": "Tiramisu Cake",
    "description": "Layered mascarpone cream and cocoa.",
    "price": 3500,
    "imageUrl": "/images/products/tiramisu-cake.jpg",
    "category": "Cakes"
  },
  {
    "name": "Tiramisu Croissant",
    "description": "Croissant filled with tiramisu cream.",
    "price": 350,
    "imageUrl": "/images/products/tiramisu-croissant.jpg",
    "category": "Pastries"
  },
  {
    "name": "Pain au Chocolat",
    "description": "Buttery pastry with dark chocolate.",
    "price": 250,
    "imageUrl": "/images/products/pain-au-chocolat.jpg",
    "category": "Pastries"
  },
  {
    "name": "Chocolate Loaf Cake",
    "description": "Rich chocolate loaf with cocoa frosting.",
    "price": 1200,
    "imageUrl": "/images/products/chocolate-loaf.jpg",
    "category": "Cakes"
  },
  {
    "name": "Assorted Donuts (6)",
    "description": "Sugar, sprinkle and chocolate-drizzle donuts.",
    "price": 700,
    "imageUrl": "/images/products/assorted-donuts.jpg",
    "category": "Donuts"
  },
  {
    "name": "Chocolate Sprinkle Donuts (6)",
    "description": "Chocolate glaze with rainbow sprinkles.",
    "price": 650,
    "imageUrl": "/images/products/chocolate-donuts.jpg",
    "category": "Donuts"
  },
  {
    "name": "Vanilla Layer Cake",
    "description": "Light vanilla sponge with buttercream.",
    "price": 3000,
    "imageUrl": "/images/products/vanilla-cake.jpg",
    "category": "Cakes"
  },
  {
    "name": "Chicken Skewers (10)",
    "description": "Grilled chicken and pepper skewers.",
    "price": 1500,
    "imageUrl": "/images/catering/chicken-skewers.jpg",
    "category": "Catering"
  },
  {
    "name": "Fresh Juice (jug)",
    "description": "Freshly made fruit juice.",
    "price": 800,
    "imageUrl": "/images/catering/fresh-juice.jpg",
    "category": "Catering"
  },
  {
    "name": "Chapati Wrap & Sausage",
    "description": "Chapati wrap served with sausage.",
    "price": 350,
    "imageUrl": "/images/catering/chapati-wrap.jpg",
    "category": "Catering"
  },
  {
    "name": "Samosa Platter (30)",
    "description": "Crispy samosas with dipping sauce.",
    "price": 2400,
    "imageUrl": "/images/catering/samosa-platter.jpg",
    "category": "Catering"
  }
];

const galleryImages = [
  { imageUrl: "/images/brand/card-menu.jpg", altText: "Taste Haven catering menu card", caption: "A table for every gathering" },
  { imageUrl: "/images/brand/card-contact.jpg", altText: "Taste Haven catering contact card with a buffet", caption: "Catering across Nairobi" },
  { imageUrl: "/images/catering/samosa-platter.jpg", altText: "Freshly prepared samosas served on a platter", caption: "Samosas made for sharing" },
  { imageUrl: "/images/catering/chicken-skewers.jpg", altText: "Grilled chicken and pepper skewers", caption: "Fresh from the grill" },
  { imageUrl: "/images/catering/fresh-juice.jpg", altText: "Fresh fruit juice", caption: "A refreshing favourite" },
  { imageUrl: "/images/catering/chapati-wrap.jpg", altText: "Chapati wrap and sausage", caption: "A hearty Kenyan bite" },
  { imageUrl: "/images/products/assorted-donuts.jpg", altText: "Assorted decorated doughnuts", caption: "Something sweet to celebrate" },
  { imageUrl: "/images/products/tiramisu-cake.jpg", altText: "Layered tiramisu cake", caption: "Made to mark the moment" },
];

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@tastehaven.com";
  const password = process.env.ADMIN_PASSWORD ?? "change-me-now";
  await prisma.admin.upsert({
    where: { email }, update: {},
    create: { email, password: await bcrypt.hash(password, 12) },
  });
  await prisma.siteSetting.upsert({ where: { id: "singleton" }, update: {}, create: {} });
  if ((await prisma.galleryImage.count()) === 0) {
    await prisma.galleryImage.createMany({ data: galleryImages.map((image, sortOrder) => ({ ...image, sortOrder, siteSettingId: "singleton" })) });
  }
  if ((await prisma.product.count()) === 0) await prisma.product.createMany({ data: products });
  console.log("Seeded admin:", email, ",", products.length, "products, and", galleryImages.length, "gallery images");
}
main().finally(() => prisma.$disconnect());
