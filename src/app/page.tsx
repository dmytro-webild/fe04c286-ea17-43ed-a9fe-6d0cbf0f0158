"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="large"
        background="blurBottom"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "FAQs",
          id: "#faqs",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoAlt="Himalaya Tibetan Momo Logo"
      brandName="Himalaya Tibetan Momo"
      button={{
        text: "Order Online",
        href: "https://www.himalayatibetanmomo.com/order-online",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardScroll
      background={{
        variant: "rotated-rays-animated-grid",
      }}
      title="Himalaya Tibetan Momo: Authentic Flavors, Warm Hospitality"
      description="Experience the true taste of Tibet in a cozy bistro setting, praised for its juicy momos, comforting noodle dishes, and gracious service."
      buttons={[
        {
          text: "Order Online",
          href: "https://www.himalayatibetanmomo.com/order-online",
        },
        {
          text: "View Menu",
          href: "https://www.himalayatibetanmomo.com/menu",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cups-vegetables-with-statue-peanuts_23-2148382822.jpg"
      imageAlt="Delicious Tibetan Momos and Noodle Dishes"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Our Story: A Taste of Tibet in Nyack"
      description="Himalaya Tibetan Momo offers an authentic dining experience, featuring homemade recipes passed down through generations. Our staff, authentically from Tibet, ensures every dish, from vegetarian entrees to savory thenthuk, delivers incredible taste and evokes long-lost memories of organic flavors. We are committed to personal, gracious service in a welcoming atmosphere. Even during late hours, customers feel welcome."
      imageSrc="http://img.b2bpic.net/free-photo/soup-spices-near-dishes_23-2147894954.jpg"
      imageAlt="Cozy and welcoming interior of Himalaya Tibetan Momo restaurant"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "veg-fried-rice",
          name: "Veg Fried Rice",
          price: "$12.00",
          variant: "Popular vegetarian choice",
          imageSrc: "http://img.b2bpic.net/free-photo/appetizing-healthy-rice-with-vegetables-white-plate-wooden-table_2829-19788.jpg",
          imageAlt: "Vegetable Fried Rice",
        },
        {
          id: "chicken-chow-mein",
          name: "Chicken Chow Mein",
          price: "$14.00",
          variant: "Classic noodle dish",
          imageSrc: "http://img.b2bpic.net/free-photo/spicy-tuna-pasta_1339-1449.jpg",
          imageAlt: "Chicken Chow Mein",
        },
        {
          id: "vegetarian-momo",
          name: "Vegetarian Momo",
          price: "$10.00",
          variant: "Steamed dumplings",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-traditional-food-khinkali-dushbere-gurze-served-with-turshu_114579-741.jpg",
          imageAlt: "Vegetarian Momos",
        },
        {
          id: "beef-momo",
          name: "Beef Momo",
          price: "$11.00",
          variant: "Juicy steamed dumplings",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-italian-dumplings-recipe-served-plate_116380-12.jpg",
          imageAlt: "Beef Momos",
        },
        {
          id: "thai-fried-rice-shrimp",
          name: "Thai Fried Rice with Shrimp",
          price: "$15.00",
          variant: "Flavorful and spicy",
          imageSrc: "http://img.b2bpic.net/free-photo/shrimp-fried-rice-white-plate-wooden-table_1150-21084.jpg",
          imageAlt: "Thai Fried Rice with Shrimp",
        },
        {
          id: "house-special-fried-rice",
          name: "House Special Fried Rice",
          price: "$16.00",
          variant: "Our signature blend",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-fried-eggs-with-tomatoes-onionnd-chicken-pan_140725-11951.jpg",
          imageAlt: "House Special Fried Rice",
        },
      ]}
      title="Customer Favorites & Menu Highlights"
      description="Explore our most loved dishes, from perfectly steamed momos to flavorful fried rice and traditional noodle dishes. Each a culinary journey to the Himalayas, crafted with authentic recipes and fresh ingredients."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "homemade-authentic",
          title: "Homemade & Authentic Recipes",
          descriptions: [
            "Our dishes are prepared with traditional recipes, ensuring genuine Tibetan flavors in every bite.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-view-delicious-breakfast-served-with-strawberries-jam-bowl-cinnamon-limes-eggs-spoons-dark-color-background_140725-159480.jpg",
          imageAlt: "Hands preparing dough for momos",
        },
        {
          id: "gracious-personal",
          title: "Gracious & Personal Service",
          descriptions: [
            "Our proprietors offer personal and gracious service, making every guest feel truly welcome and valued.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/lesbian-couple-with-guests-their-wedding_23-2150835743.jpg",
          imageAlt: "Smiling waiter serving food",
        },
        {
          id: "cozy-welcoming",
          title: "Cozy & Welcoming Atmosphere",
          descriptions: [
            "Dine in a tranquil and serene ambiance, perfect for intimate meals or gatherings with friends and family.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-restaurant_23-2150491833.jpg",
          imageAlt: "Cozy restaurant interior",
        },
        {
          id: "dog-friendly",
          title: "Dog-Friendly Outdoor Seating",
          descriptions: [
            "Enjoy your meal with your furry friends! We offer comfortable outdoor seating for you and your beloved pets.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/cute-girls-park-playing-with-little-dog_1157-32655.jpg",
          imageAlt: "Dog sitting under a table at an outdoor cafe",
        },
      ]}
      title="More Than Just Food: Our Unique Experience"
      description="At Himalaya Tibetan Momo, we pride ourselves on creating a memorable dining experience. From homemade recipes and authentic staff to dog-friendly outdoor seating, every detail is crafted for your comfort and enjoyment."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Local Resident",
          company: "Nyack, NY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-friendly-waitress-coffee-shop-barista-giving-out-takeaway-order-cappuccino-paper-cup-f_1258-134432.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "2",
          name: "Michael C.",
          role: "Food Enthusiast",
          company: "Visitor",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/waiter-serving-cup-coffee-customer_1170-635.jpg",
          imageAlt: "Michael C.",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Moments of Taste",
          company: "Community Member",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-having-lunch-cafe_1303-23875.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "4",
          name: "David K.",
          role: "Frequent Diner",
          company: "Nyack, NY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-pointing-his-empty-glass-restaurant_23-2149316805.jpg",
          imageAlt: "David K.",
        },
        {
          id: "5",
          name: "Jessica L.",
          role: "Happy Customer",
          company: "Food Blogger",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-brunette-woman-drinks-morning-coffee-cafe_613910-12134.jpg",
          imageAlt: "Jessica L.",
        },
      ]}
      kpiItems={[
        {
          value: "4.9",
          label: "Average Rating",
        },
        {
          value: "172+",
          label: "Customer Reviews",
        },
        {
          value: "92%",
          label: "5-Star Ratings",
        },
      ]}
      title="What Our Guests Are Saying"
      description="Our customers love the authentic flavors, warm ambiance, and exceptional service. Read why Himalaya Tibetan Momo is a local favorite with incredible taste."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Restaurantji",
        "Google Reviews",
        "Yelp",
        "TripAdvisor",
        "Facebook Reviews",
        "OpenTable",
        "Zomato",
      ]}
      title="Recognized & Loved by the Community"
      description="Our dedication to authentic flavors and exceptional service has earned us high praise across various platforms. Join the chorus of satisfied diners."
    />
  </div>

  <div id="faqs" data-section="faqs">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "hours",
          title: "What are your operating hours?",
          content: "We are open Tuesday-Thursday from 11:30 AM - 9 PM, Friday-Saturday from 11:30 AM - 10 PM, and Sunday from 11:30 AM - 9 PM. We are closed on Mondays.",
        },
        {
          id: "vegetarian-options",
          title: "Do you offer vegetarian options?",
          content: "Yes, we have a wide range of satisfying vegetarian entrees, momos, and noodle dishes, all prepared with excellent flavors.",
        },
        {
          id: "dog-friendly",
          title: "Is your restaurant dog-friendly?",
          content: "Absolutely! We offer dog-friendly outdoor seating so you can enjoy your meal with your beloved pets.",
        },
        {
          id: "takeout-delivery",
          title: "Do you offer takeout or delivery?",
          content: "Yes, we offer both takeout and delivery options. You can easily order online through our website or call us directly.",
        },
        {
          id: "reservations",
          title: "Do you accept reservations?",
          content: "While we welcome walk-ins, we recommend making a reservation for larger groups or during peak hours to ensure a seamless dining experience.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about Himalaya Tibetan Momo."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      text="Visit Us or Order Online for Authentic Tibetan Cuisine!"
      buttons={[
        {
          text: "Order Online",
          href: "https://www.himalayatibetanmomo.com/order-online",
        },
        {
          text: "Get Directions",
          href: "https://www.google.com/maps/dir/?api=1&destination=88+Main+St,+Nyack",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Himalaya Tibetan Momo"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Customer Favorites",
              href: "#menu",
            },
            {
              label: "Vegetarian Dishes",
              href: "https://www.himalayatibetanmomo.com/menu",
            },
            {
              label: "Momos & Noodles",
              href: "https://www.himalayatibetanmomo.com/menu",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "Team",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQs",
              href: "#faqs",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Order Online",
              href: "https://www.himalayatibetanmomo.com/order-online",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Himalaya Tibetan Momo. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
