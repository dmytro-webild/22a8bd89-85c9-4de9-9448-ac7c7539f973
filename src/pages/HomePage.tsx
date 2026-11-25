import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import MenuSection from "@/components/sections/menu/MenuSection";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import SocialProofWordmarkGrid from "@/components/sections/social-proof/SocialProofWordmarkGrid";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Apple, Beef, Coffee, Heart, Leaf, LeafyGreen, Milk, Sun, Utensils, Wheat } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="The Red Fork"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Open · Closes 2 PM",
            text: "Popular breakfast dishes & signature burgers in Greenbush",
            href: "#menu"
          }}
          title="The Red Fork in Greenbush, MI"
          description="Versatile restaurant serving popular breakfast dishes and signature burgers cooked fresh daily. Located at 3228 US-23 N, Greenbush, MI 48738."
          primaryButton={{
            text: "Explore our menu",
            href: "#menu"
          }}
          secondaryButton={{
            text: "Call (989) 739-7659",
            href: "#contact"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-couple-talking-while-eating-lunch-restaurant_637285-9017.jpg",
              imageAlt: "couple eating lunch in restaurant"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/back-view-people-sitting-table_23-2150124807.jpg",
              imageAlt: "woman taking photo of food"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/group-young-people-enjoying-dinner-wine_23-2148454118.jpg",
              imageAlt: "friends having drinks at table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-african-american-couple-love-having-great-time-together-their-dating-attractive-couple-enjoying-each-other-eating-restaurant_613910-5607.jpg",
              imageAlt: "couple enjoying dinner at restaurant"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/group-friends-having-lunch-together-restaurant_23-2150520109.jpg",
              imageAlt: "friends having lunch in restaurant"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/group-diverse-friends-taking-selfie-with-mobile-phone-while-enjoying-meal-together-restaurant-friends-concept_58466-16339.jpg",
              imageAlt: "friends eating tacos at restaurant"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Our kitchen"
          title="Versatile restaurant in Greenbush."
          titleMuted="Popular breakfast dishes & signature burgers."
          otherTitle="Standard diners"
          otherItems={[
            "Pre-packaged frozen patties and artificial ingredients",
            "Pre-made commercial sauces and generic seasonings",
            "Rushed service with generic fast-food portion sizes",
            "Limited breakfast choices and missing local flavor",
            "Outdated locations without community focus"
          ]}
          brandName="Red Fork"
          brandIcon={Utensils}
          items={[
            "Popular scratch-cooked breakfast dishes prepared fresh daily",
            "Signature juicy craft burgers grilled to order",
            "Convenient dining at 3228 US-23 N, Greenbush, MI 48738",
            "Friendly neighborhood service — open daily until 2:00 PM",
            "Order ahead or check wait times at (989) 739-7659"
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Menu & Highlights"
          title="Popular breakfast dishes"
          titleMuted="& signature burgers."
          items={[
            {
              title: "Popular Breakfast Dishes",
              description: "Scratch-cooked morning classics including brioche french toast, corned beef hash, loaded omelets, and farm-fresh egg platters.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-breakfast-meal-assortment_23-2148833916.jpg",
              imageAlt: "High angle delicious breakfast meal assortment",
              button: {
                text: "See full menu & prices",
                href: "#menu"
              }
            },
            {
              title: "Signature Burgers & Subs",
              description: "Hearty signature craft burgers grilled to perfection, gourmet subs, and pub baskets served with golden sides.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MP2bZRlt3mMwTKqKcYQId6yf3h/uploaded-1795628120735-x054wg63.jpg",
              imageAlt: "Signature burger and coffee selection",
              button: {
                text: "View burger options",
                href: "#menu"
              }
            },
            {
              title: "Visit Us at 3228 US-23 N",
              description: "Located at 3228 US-23 N, Greenbush, MI 48738. Open daily through 2:00 PM for breakfast and lunch. Call (989) 739-7659.",
              imageSrc: "https://img.b2bpic.net/free-photo/rustic-deck-with-patio-furniture-vegetation_23-2150698464.jpg",
              imageAlt: "Rustic deck with patio furniture and vegetation",
              button: {
                text: "Get location info",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="menu" data-webild-section="MenuSection" data-webild-section-id="MenuSection-1" data-section="menu">
        <MenuSection />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Guest reviews"
          title="Loved by locals"
          titleMuted="and US-23 travelers."
          secondaryButton={{
            text: "Visit us today",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "The signature burgers and breakfast hash at The Red Fork are hands down the best in Greenbush. Perfect stop right on US-23!",
              name: "Holly Morales",
              role: "Morning Regular",
              company: "Greenbush Local",
              icon: Utensils
            },
            {
              quote: "Fluffy French Toast and signature burgers! The versatile menu has something fantastic for everyone in the family.",
              name: "Liam Sullivan",
              role: "Weekend Visitor",
              company: "Breakfast & Burger Fan",
              icon: Coffee
            },
            {
              quote: "The signature burgers are juicy and cooked fresh. Super friendly team at 3228 US-23 N. We stop by every time we pass through.",
              name: "Leah Hughes",
              role: "Regular Guest",
              company: "Local Resident",
              icon: Heart
            },
            {
              quote: "Great breakfast dishes, delicious coffee, and amazing burgers. They close at 2 PM, so make sure to get in early!",
              name: "Andre Foster",
              role: "Greenbush Resident",
              company: "Neighbor",
              icon: Wheat
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="logos" data-webild-section="SocialProofWordmarkGrid" data-webild-section-id="SocialProofWordmarkGrid-1" data-section="logos">
        <SocialProofWordmarkGrid
          title="Proudly working with regional growers"
          items={[
            {
              name: "Greenbush Farm",
              icon: Leaf
            },
            {
              name: "Highland Dairy",
              icon: Milk
            },
            {
              name: "Heritage Meats",
              icon: Beef
            },
            {
              name: "Sunrise Roasts",
              icon: Coffee
            },
            {
              name: "Valley Organic",
              icon: LeafyGreen
            },
            {
              name: "Midwest Grain",
              icon: Wheat
            },
            {
              name: "Local Gardens",
              icon: Sun
            },
            {
              name: "River Orchards",
              icon: Apple
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="Good to know"
          title="Before you visit"
          titleMuted="Essential dining details."
          items={[
            {
              title: "Where is The Red Fork located?",
              description: "We are located at 3228 US-23 N, Greenbush, MI 48738."
            },
            {
              title: "What are your opening hours?",
              description: "We are open daily for breakfast and lunch until 2:00 PM."
            },
            {
              title: "What kind of food do you serve?",
              description: "We are a versatile restaurant serving popular breakfast dishes and signature burgers prepared fresh daily."
            },
            {
              title: "What is your phone number?",
              description: "You can reach us directly at (989) 739-7659 or visit miredfork.com."
            },
            {
              title: "Do you accept reservations or call-ahead orders?",
              description: "We seat guests on a first-come, first-served basis. Call (989) 739-7659 for call-ahead or wait-time questions."
            },
            {
              title: "Are dietary options available?",
              description: "Yes, vegetarian options and custom breakfast & burger configurations are available upon request."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Visit us at 3228 US-23 N,"
          titleMuted="or call (989) 739-7659."
          labels={{
            firstName: "First Name",
            lastName: "Last Name",
            email: "Email Address",
            company: "Phone or Party Size",
            message: "Questions or Special Requests"
          }}
          placeholders={{
            firstName: "Guest",
            lastName: "Name",
            email: "hello@miredfork.com",
            company: "(989) 739-7659",
            message: "Inquire about today's breakfast dishes, signature burgers, or wait times..."
          }}
          primaryButton={{
            text: "Send Message"
          }}
          note="3228 US-23 N, Greenbush, MI 48738 • Phone: (989) 739-7659 • Open daily until 2:00 PM"
          successText="Thank you. We look forward to welcoming you to The Red Fork."
          imageSrc="https://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893498.jpg"
          imageAlt="Top view over food banquet"
        />
      </div>
    </>
  );
}
