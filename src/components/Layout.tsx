import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Utensils } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="The Red Fork"
          logoIcon={Utensils}
          navItems={[
            {
              name: "Full Menu",
              href: "#menu"
            },
            {
              name: "Our Kitchen",
              href: "#about"
            },
            {
              name: "Highlights",
              href: "#services"
            },
            {
              name: "Guest Reviews",
              href: "#testimonial"
            },
            {
              name: "Visit Info",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Find Us",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="The Red Fork"
          brandIcon={Utensils}
          description="Versatile restaurant serving popular breakfast dishes and signature burgers. Open daily until 2:00 PM at 3228 US-23 N, Greenbush, MI 48738. Phone: (989) 739-7659."
          columns={[
            {
              title: "Explore",
              items: [
                {
                  label: "Full Menu & Prices",
                  href: "#menu"
                },
                {
                  label: "Breakfast Favorites",
                  href: "#menu"
                },
                {
                  label: "Signature Burgers",
                  href: "#menu"
                },
                {
                  label: "Our Kitchen",
                  href: "#about"
                },
                {
                  label: "Guest Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Visit Us",
              items: [
                {
                  label: "3228 US-23 N, Greenbush",
                  href: "#contact"
                },
                {
                  label: "(989) 739-7659",
                  href: "tel:9897397659"
                },
                {
                  label: "Open · Closes 2:00 PM",
                  href: "#faq"
                },
                {
                  label: "Common Questions",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Website (miredfork.com)",
                  href: "https://miredfork.com"
                },
                {
                  label: "Farm Partners",
                  href: "#logos"
                },
                {
                  label: "Get in Touch",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 The Red Fork. All rights reserved."
        />
      </footer>
    </div>
  );
}
