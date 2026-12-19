import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Delta Studio"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Showcase",
              href: "#showcase"
            },
            {
              name: "Why Us",
              href: "#metrics"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          contact={{
            text: "ali@deltastudio.agency",
            href: "mailto:ali@deltastudio.agency"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/uploaded-1797665719826-w4h6eq73.png"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Delta Studio"
          links={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
          tagline="Websites that win clients. Built in 48 hours for a $750 flat rate."
          copyright="© 2026 Delta Studio. All rights reserved."
          logoSrc="https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/uploaded-1797665719826-w4h6eq73.png"
        />
      </footer>
    </div>
  );
}
