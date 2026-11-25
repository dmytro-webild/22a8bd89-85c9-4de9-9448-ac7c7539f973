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
              name: "Our Kitchen",
              href: "#about"
            },
            {
              name: "Menu Highlights",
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
          description="Artisanal comfort food crafted from fresh local ingredients. Open Wednesday through Sunday from 7:00 AM to 2:00 PM at 124 Main Street, Greenbush."
          columns={[
            {
              title: "Explore",
              items: [
                {
                  label: "Scratch Kitchen",
                  href: "#services"
                },
                {
                  label: "Our Traditions",
                  href: "#about"
                },
                {
                  label: "Farm Partners",
                  href: "#logos"
                },
                {
                  label: "Guest Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Visit",
              items: [
                {
                  label: "Hours & Location",
                  href: "#contact"
                },
                {
                  label: "Common Questions",
                  href: "#faq"
                },
                {
                  label: "Get in Touch",
                  href: "#contact"
                },
                {
                  label: "Privacy Policy",
                  href: "#"
                }
              ]
            },
            {
              title: "Social",
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                },
                {
                  label: "Community",
                  href: "#about"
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
