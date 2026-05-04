"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Building2, Globe, Rocket, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="medium"
        background="fluid"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Starthub Miami"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Fueling Your Startup Growth in Miami"
      description="Starthub Miami offers world-class office space, virtual office solutions, and a community of innovators designed to help your business scale faster than ever."
      testimonials={[
        {
          name: "Elena Rodriguez",
          handle: "@elenar",
          testimonial: "Starthub transformed how we work. The Miami community here is unparalleled.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/accountant-busy-modern-startup-agency-imputing-financial-figures-pc_482257-126653.jpg?_wi=1",
          imageAlt: "miami office startup space",
        },
        {
          name: "Marcello Silva",
          handle: "@marcellos",
          testimonial: "The best office experience in Miami. Incredible support and amenities.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/empty-office-with-analytics-diagrams-screen-running-economy-statistics-computers-business-space-startup-company-with-research-plans-charts-late-night-handheld-shot_482257-65066.jpg?_wi=1",
          imageAlt: "miami office startup space",
        },
        {
          name: "Jordan Lee",
          handle: "@jlee",
          testimonial: "Scaling my startup became effortless once I joined Starthub.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-colleagues-working-laptop-together-office-looking-screen_1098-20303.jpg?_wi=1",
          imageAlt: "miami office startup space",
        },
        {
          name: "Sarah Chen",
          handle: "@schen",
          testimonial: "World-class office and a network that actually helps.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-celebrating-work-medium-shot_23-2149305061.jpg",
          imageAlt: "miami office startup space",
        },
        {
          name: "Alex Rivera",
          handle: "@arivera",
          testimonial: "The perfect ecosystem for any high-growth startup.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-mobile-phone_23-2148018672.jpg?_wi=1",
          imageAlt: "miami office startup space",
        },
      ]}
      tag="Join the Miami Tech Revolution"
      imageSrc="http://img.b2bpic.net/free-photo/accountant-busy-modern-startup-agency-imputing-financial-figures-pc_482257-126653.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-business-woman-travelling-by-electro-car_1303-20466.jpg",
          alt: "Young business woman travelling by electro car",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-man-near-glass-wall_23-2147747847.jpg",
          alt: "Smiling man near glass wall",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-businessman-glasses-showing-okay-hand-sign-sitting-with-laptop-cafe-working-remotely-recommends-coworking-space_1258-314260.jpg",
          alt: "Portrait of handsome businessman in glasses",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-working-laptop_23-2150283260.jpg",
          alt: "Medium shot man working on laptop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/goal-oriented-entrepreneur-focuses-his-business-career-development_482257-116941.jpg",
          alt: "Goal oriented entrepreneur",
        },
      ]}
      avatarText="Join 500+ thriving startups"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Coworking Spaces",
          description: "High-speed internet, ergonomic desks, and inspiring office hubs.",
          bentoComponent: "reveal-icon",
          icon: Building2,
          imageSrc: "http://img.b2bpic.net/free-photo/empty-office-with-analytics-diagrams-screen-running-economy-statistics-computers-business-space-startup-company-with-research-plans-charts-late-night-handheld-shot_482257-65066.jpg?_wi=2",
          imageAlt: "modern open office desk",
        },
        {
          title: "Networking Events",
          description: "Connect with investors and top talent in the heart of Miami.",
          bentoComponent: "reveal-icon",
          icon: Users,
          imageSrc: "http://img.b2bpic.net/free-photo/accountant-busy-modern-startup-agency-imputing-financial-figures-pc_482257-126653.jpg?_wi=3",
          imageAlt: "modern open office desk",
        },
        {
          title: "Virtual Office",
          description: "Professional business address and mail handling for remote teams.",
          bentoComponent: "reveal-icon",
          icon: Globe,
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-colleagues-working-laptop-together-office-looking-screen_1098-20303.jpg?_wi=2",
          imageAlt: "modern open office desk",
        },
      ]}
      title="Why Starthub Miami?"
      description="Everything your startup needs to succeed in a competitive tech environment."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Startups Supported",
          description: "Companies grew with us",
          icon: Rocket,
        },
        {
          id: "m2",
          value: "$100M+",
          title: "Funding Raised",
          description: "Capital raised by members",
          icon: TrendingUp,
        },
        {
          id: "m3",
          value: "20+",
          title: "Global Markets",
          description: "International reach",
          icon: Globe,
        },
      ]}
      title="Our Impact in Numbers"
      description="Driving success for hundreds of local and international ventures."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Elena Rodriguez",
          role: "CEO",
          company: "MiamiTech",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-mobile-phone_23-2148018672.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Marcello Silva",
          role: "CTO",
          company: "CloudScale",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/system-administrator-debugging-company-servers-preventing-failures_482257-124869.jpg",
        },
        {
          id: "3",
          name: "Jordan Lee",
          role: "Founder",
          company: "BioInnovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-holding-phone_23-2147689798.jpg",
        },
        {
          id: "4",
          name: "Sarah Chen",
          role: "Director",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-artist_23-2147781632.jpg",
        },
        {
          id: "5",
          name: "Alex Rivera",
          role: "Manager",
          company: "LogicFlow",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-handsome-businessman-wearing-glasses-standing-office-looking-side-relax-profile-pose-with-natural-face-with-confident-smile_839833-17650.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "98%",
          label: "Retention Rate",
        },
        {
          value: "5x",
          label: "Growth Average",
        },
        {
          value: "24/7",
          label: "Support",
        },
      ]}
      title="Member Success Stories"
      description="Don't just take our word for it—listen to the startups winning at Starthub."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "Do you offer daily coworking rates?",
          content: "Yes, we offer flexible day passes for digital nomads and visiting professionals.",
        },
        {
          id: "faq2",
          title: "Can I use your address for my LLC?",
          content: "Absolutely! Our virtual office plans provide you with a professional business address.",
        },
        {
          id: "faq3",
          title: "Do you offer investor networking?",
          content: "We host regular pitch events and connection sessions with major Miami VC firms.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Everything you need to know about our plans and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Let's Connect"
      title="Ready to Start Your Miami Journey?"
      description="Schedule a tour of our office space or get in touch with our team today."
      buttons={[
        {
          text: "Book a Tour",
          href: "#",
        },
        {
          text: "Contact Support",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Starthub Miami"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
