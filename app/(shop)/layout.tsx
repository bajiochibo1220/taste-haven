import AdminDot from "@/components/AdminDot";
import ChatWidget from "@/components/ChatWidget";
import StoreFooter from "@/components/StoreFooter";
import { prisma } from "@/lib/prisma";
import WhatsAppButton from "@/components/WhatsAppButton";

// Customer-facing pages only: hidden admin dot + question widget.
export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const settings = await prisma.siteSetting.upsert({ where: { id: "singleton" }, update: {}, create: {} });
  return <>{children}<StoreFooter whatsapp={settings.whatsapp} email={settings.email} mapLocation={settings.mapLocation} instagram={settings.instagram} facebook={settings.facebook} tiktok={settings.tiktok} /><WhatsAppButton phone={settings.whatsapp} message={settings.whatsappMessage} /><AdminDot /><ChatWidget /></>;
}
