import AdminDot from "@/components/AdminDot";
import ChatWidget from "@/components/ChatWidget";
import StoreFooter from "@/components/StoreFooter";

// Customer-facing pages only: hidden admin dot + question widget.
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<StoreFooter /><AdminDot /><ChatWidget /></>;
}
