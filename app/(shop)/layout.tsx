import AdminDot from "@/components/AdminDot";
import ChatWidget from "@/components/ChatWidget";

// Customer-facing pages only: hidden admin dot + question widget.
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (<>{children}<AdminDot /><ChatWidget /></>);
}
