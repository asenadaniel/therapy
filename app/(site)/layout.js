import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata = { title: "The Healing Experience | Wellness & Personal Growth", description: "Trauma-informed and faith-based counseling, personal development, and organizational wellness." };
export default function RootLayout({ children }) { return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>; }
