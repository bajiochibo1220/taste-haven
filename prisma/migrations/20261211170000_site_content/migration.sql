ALTER TABLE "SiteSetting"
  ADD COLUMN "heroEyebrow" TEXT NOT NULL DEFAULT 'Bites & food, made with care',
  ADD COLUMN "heroTitle" TEXT NOT NULL DEFAULT 'Good food. Full hearts.',
  ADD COLUMN "heroDescription" TEXT NOT NULL DEFAULT 'Welcome to Taste Haven, where fresh bakes and generous Kenyan flavours turn an everyday meal into a reason to gather.',
  ADD COLUMN "heroImageUrl" TEXT NOT NULL DEFAULT '/images/catering/samosa-platter.jpg',
  ADD COLUMN "aboutHeading" TEXT NOT NULL DEFAULT 'Made with care. Remembered with joy.',
  ADD COLUMN "aboutDescription" TEXT NOT NULL DEFAULT 'We believe good food does more than fill a plate. It welcomes guests, brings families together and makes every celebration feel personal. From the first batch to the final serving, we put care into every detail.',
  ADD COLUMN "aboutHighlights" TEXT NOT NULL DEFAULT E'Freshly prepared in small batches\nGenerous portions for sharing\nMenu for sweet and savoury tastes\nNairobi service for real occasions',
  ADD COLUMN "aboutImageUrl" TEXT NOT NULL DEFAULT '/images/brand/card-menu.jpg',
  ADD COLUMN "cateringHeading" TEXT NOT NULL DEFAULT 'Gather well. We’ll bring the good food.',
  ADD COLUMN "cateringDescription" TEXT NOT NULL DEFAULT 'Weddings, anniversaries, luncheons, birthdays, social events and meetings: tell us what you’re planning and we’ll help make the table feel welcoming.',
  ADD COLUMN "cateringImageUrl" TEXT NOT NULL DEFAULT '/images/brand/card-contact.jpg',
  ADD COLUMN "whatsappMessage" TEXT NOT NULL DEFAULT 'Hello Taste Haven, I’d like to ask about your menu.',
  ADD COLUMN "mapLocation" TEXT NOT NULL DEFAULT 'Nairobi, Kenya';

CREATE TABLE "GalleryImage" (
  "id" TEXT NOT NULL,
  "imageUrl" TEXT NOT NULL,
  "altText" TEXT NOT NULL,
  "caption" TEXT,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isVisible" BOOLEAN NOT NULL DEFAULT true,
  "siteSettingId" TEXT NOT NULL DEFAULT 'singleton',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "GalleryImage_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "GalleryImage_siteSettingId_fkey" FOREIGN KEY ("siteSettingId") REFERENCES "SiteSetting"("id") ON DELETE CASCADE ON UPDATE CASCADE
);