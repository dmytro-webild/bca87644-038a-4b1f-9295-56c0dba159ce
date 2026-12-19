import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Delta Studio"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="00 / Intro"
          title="Websites That Win Clients."
          description="Premium websites for US small businesses. Built in 48 hours. Love it or pay nothing."
          primaryButton={{
            text: "Start Your Project",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Let's Talk",
            href: "#contact"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / MOBILE FIRST"
          title="Delta Studio creates custom mobile websites that turn site visitors into paying clients."
          description="75% of your customers see your site on a phone. Every pixel optimized for mobile, click-to-call, fast loads, stunning on any screen."
          button={{
            text: "View our services",
            href: "#services"
          }}
          visionTag="02 / STANDARDS"
          items={[
            {
              title: "SPEED"
            },
            {
              title: "MOBILE"
            },
            {
              title: "CONVERT"
            }
          ]}
          line="✦ Built fast. Built to win."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Conversion Focused"
          items={[
            {
              title: "Plumbers",
              description: "High-conversion sites engineered for local search dominance and quick emergency calls.",
              image: "https://img.b2bpic.net/free-photo/full-shot-man-holding-glass_23-2149535122.jpg",
              imageAlt: "Full shot man holding glass"
            },
            {
              title: "Roofers",
              description: "Lead-capturing layouts optimized for booking estimates directly from mobile devices.",
              image: "https://img.b2bpic.net/free-photo/man-working-roof-medium-shot_23-2149343644.jpg",
              imageAlt: "Man working on roof medium shot"
            },
            {
              title: "HVAC & Electrical",
              description: "Mobile-fast interfaces to ensure your clients reach you when they need help immediately.",
              image: "https://img.b2bpic.net/free-photo/smiling-teenager-standing-with-her-skateboard_1140-227.jpg",
              imageAlt: "Smiling teenager standing with her skateboard"
            },
            {
              title: "Landscapers",
              description: "Sleek mobile galleries and inquiry forms designed to convert local homeowners fast.",
              image: "https://img.b2bpic.net/free-photo/businesswoman-suit-walking-city-going-work-with-laptop-documents-corporate-people_1258-194039.jpg",
              imageAlt: "Businesswoman in suit walking in city going to work with laptop and documents corporate people"
            },
            {
              title: "Contractors",
              description: "High-impact portfolio sites that highlight past work and generate steady estimate requests.",
              image: "https://img.b2bpic.net/free-photo/man-working-mdf-boards-warehouse_23-2149384861.jpg",
              imageAlt: "Man working in a mdf boards warehouse",
              button: {
                text: "Start your build",
                href: "#pricing"
              }
            }
          ]}
          description="We specialize in service businesses that rely on their phones ringing."
        />
      </div>

      <div id="showcase" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="showcase" className="relative z-[45]">
        <LiquidGlassCarousel
          tag="03 / SHOWCASE"
          title="Work Engineered to Convert"
          description="Photos bend and split into colour as they slide through our glass lens visual showcase."
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="04 / ZERO RISK"
          title="We Build First, You Pay Later"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/site/34fc363c-ad77-4eb0-a8c5-00143d2e2c44.webp"
          imageAlt="Development"
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Risk-free guarantee"
            },
            {
              value: 48,
              suffix: "h",
              label: "Turnaround time"
            },
            {
              value: 750,
              prefix: "$",
              label: "Flat rate price"
            },
            {
              value: 0,
              prefix: "$",
              label: "Upfront cost"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Simple Pricing"
          title="One Flat Rate"
          description="Premium websites for US small businesses. Everything handled, no surprises."
          items={[
            {
              title: "All-Inclusive",
              description: "Complete mobile-first website package. Everything handled, no hidden fees.",
              price: "$750",
              period: "USD / Flat Rate",
              specs: [
                {
                  label: "Turnaround",
                  value: "48 hours"
                },
                {
                  label: "Design",
                  value: "Mobile-optimized & custom"
                },
                {
                  label: "Hosting",
                  value: "Included free"
                },
                {
                  label: "Guarantee",
                  value: "Love it or pay nothing"
                }
              ],
              button: {
                text: "Go Live Now",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / QUESTIONS"
          title="How it works"
          items={[
            {
              title: "How long does it take?",
              description: "From brief to live site in under 48 hours."
            },
            {
              title: "What happens if I don't like the site?",
              description: "You owe us nothing. We build it completely for free before you pay."
            },
            {
              title: "Is hosting included?",
              description: "Yes, hosting and connection are completely handled."
            },
            {
              title: "How much does a website cost?",
              description: "We charge a flat rate of $750. No hidden fees or unexpected costs."
            },
            {
              title: "How do we get started?",
              description: "Send us an email at ali@deltastudio.agency to launch your 48-hour build."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Let's build your site."
          fields={[
            {
              name: "name",
              label: "Your name",
              placeholder: "Full name",
              required: true
            },
            {
              name: "email",
              label: "Your email",
              type: "email",
              placeholder: "ali@deltastudio.agency",
              required: true
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "Your phone number"
            },
            {
              name: "message",
              label: "Project details",
              type: "textarea",
              placeholder: "Tell us about your business",
              required: true
            }
          ]}
          servicesLabel="Select service"
          services={[
            "Mobile Website",
            "Site Redesign",
            "Landing Page",
            "Custom Site"
          ]}
          button={{
            text: "Send Request"
          }}
          successText="Sent! Ali will reply to you within 24 hours."
          sendingText="Sending..."
          errorText="Not sent, please email ali@deltastudio.agency directly."
        />
      </div>
    </>
  );
}
