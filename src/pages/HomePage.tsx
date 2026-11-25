import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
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
            label: "Fresh",
            text: "Scratch-made comfort food cooked daily",
            href: "#services"
          }}
          title="Fresh artisanal comfort food in Greenbush"
          description="Artisanal comfort food cooked daily using local ingredients, served hot in a warm neighborhood setting."
          primaryButton={{
            text: "Explore our menu",
            href: "#services"
          }}
          secondaryButton={{
            text: "Visit our kitchen",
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
          title="Every dish built from scratch."
          titleMuted="How we bring comfort home."
          otherTitle="Standard diners"
          otherItems={[
            "Pre-packaged frozen ingredients reheated fast",
            "Artificial flavors and pre-made sauces",
            "Rushed service and mass production",
            "Outsourced baked goods and pastries",
            "Generic menus without local ties"
          ]}
          brandName="Red Fork"
          brandIcon={Utensils}
          items={[
            "Scratch-cooked meals prepared fresh every morning",
            "Slow-simmered sauces and house marinades",
            "Warm community setting at 124 Main Street",
            "Pastries baked daily by chef Callum Turner",
            "Produce sourced directly from nearby farms"
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Our core values"
          title="Scratch cooking"
          titleMuted="from local farms."
          items={[
            {
              title: "Farm-to-table freshness",
              description: "Fresh produce and pasture-raised eggs delivered straight from nearby regional farms every single morning.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-breakfast-meal-assortment_23-2148833916.jpg",
              imageAlt: "High angle delicious breakfast meal assortment",
              button: {
                text: "Learn our story",
                href: "#about"
              }
            },
            {
              title: "Made from scratch",
              description: "Time-tested comfort food recipes prepared fresh in our kitchen daily, from brioche french toast to signature hash.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MP2bZRlt3mMwTKqKcYQId6yf3h/uploaded-1795628120735-x054wg63.jpg",
              imageAlt: "barista serving coffee at counter",
              button: {
                text: "Visit us",
                href: "#contact"
              }
            },
            {
              title: "Warm community space",
              description: "A cozy neighborhood dining atmosphere built for long breakfasts, hearty classic lunches, and friendly conversation.",
              imageSrc: "https://img.b2bpic.net/free-photo/rustic-deck-with-patio-furniture-vegetation_23-2150698464.jpg",
              imageAlt: "Rustic deck with patio furniture and vegetation",
              button: {
                text: "Get location",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Guest reviews"
          title="Plates loved by"
          titleMuted="our neighbors."
          secondaryButton={{
            text: "Visit us today",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "The Signature Corned Beef Hash is unlike anything else in Greenbush. Crisp edges and perfectly poached eggs every single time.",
              name: "Holly Morales",
              role: "Morning Regular",
              company: "Greenbush Local",
              icon: Utensils
            },
            {
              quote: "Fluffy Brioche French Toast paired with house artisanal coffee. The warm rustic setting makes you want to linger all morning.",
              name: "Liam Sullivan",
              role: "Weekend Visitor",
              company: "Breakfast Fan",
              icon: Coffee
            },
            {
              quote: "You can taste the scratch cooking in every bite of their Beer-Battered Fish & Chips. Real local ingredients and honest portion sizes.",
              name: "Leah Hughes",
              role: "Regular Guest",
              company: "Local Resident",
              icon: Heart
            },
            {
              quote: "Fresh daily kitchen pastries and warm hospitality right on Main Street. The Red Fork is easily our family's favorite weekend spot.",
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
              title: "Where are you located?",
              description: "Find us at 124 Main Street, Greenbush. Street parking is available nearby."
            },
            {
              title: "Do you accept reservations?",
              description: "We seat guests on a first-come, first-served basis. Stop by anytime during our opening hours."
            },
            {
              title: "What are your hours of operation?",
              description: "We are open Wednesday through Sunday from 7:00 AM to 2:00 PM for breakfast and lunch."
            },
            {
              title: "Do you offer vegetarian and vegan options?",
              description: "Yes, we serve fresh plant-based options alongside our classic scratch-made breakfast and lunch plates."
            },
            {
              title: "Are gluten-free choices available?",
              description: "Several menu items can be prepared gluten-free upon request. Please inform your server of any dietary preferences."
            },
            {
              title: "How can guests contact the kitchen team?",
              description: "You can reach us by email at hello@miredfork.com or speak directly with our counter team when visiting."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Get in touch,"
          titleMuted="we would love to host you."
          labels={{
            firstName: "First Name",
            lastName: "Last Name",
            email: "Email Address",
            company: "Party Size",
            message: "Questions or Requests"
          }}
          placeholders={{
            firstName: "Callum",
            lastName: "Turner",
            email: "hello@miredfork.com",
            company: "Table of 4",
            message: "Tell us about dietary needs or party plans."
          }}
          primaryButton={{
            text: "Send Message"
          }}
          note="Open Wed to Sun from 7am to 2pm in Greenbush."
          successText="Thank you. We look forward to welcoming you to The Red Fork."
          imageSrc="https://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893498.jpg"
          imageAlt="Top view over food banquet"
        />
      </div>
    </>
  );
}
