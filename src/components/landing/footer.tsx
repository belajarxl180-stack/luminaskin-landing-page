import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full">
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <Logo />
                <div className="flex items-center gap-6">
                    <Link href="mailto:support@brand.com" className="text-muted-foreground hover:text-foreground">
                        <Mail className="h-6 w-6" />
                        <span className="sr-only">Email</span>
                    </Link>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                        <Instagram className="h-6 w-6" />
                        <span className="sr-only">Instagram</span>
                    </Link>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                        <MessageCircle className="h-6 w-6" />
                        <span className="sr-only">WhatsApp</span>
                    </Link>
                </div>
                <div className="text-center md:text-left text-muted-foreground">
                    <p>Email: support@brand.com</p>
                    <p>Instagram: @brand_skincare</p>
                    <p>WhatsApp: +62xxx</p>
                </div>
            </div>
            <Separator className="my-6 border-[#B76E79]/50" />
            <div className="text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} Brand Skincare. All Rights Reserved.
            </div>
        </div>
    </footer>
  );
}
