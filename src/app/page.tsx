"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="large"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Grover Plumbing and Gas"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Trusted Plumbing & Gas Experts in Auckland"
      description="Reliable plumbing, gasfitting, drainage, and maintenance services for residential and commercial properties in Flatbush and greater Auckland."
      buttons={[
        {
          text: "Request a Free Quote",
          href: "#contact",
        },
        {
          text: "Call Now: 021 217 5788",
          href: "tel:0212175788",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-cleaning-kitchen-rack-with-pull-out-faucet-sprayer-rinsing-drainer_169016-69667.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/tools-materials-sanitary-works_93675-131728.jpg",
          alt: "Tools and materials for sanitary works",
        },
        {
          src: "http://img.b2bpic.net/free-photo/profile-man-touching-socket-wall-with-screwdriver_259150-58245.jpg",
          alt: "Profile of man touching socket on wall with screwdriver",
        },
        {
          src: "http://img.b2bpic.net/free-photo/technician-checking-heating-system-boiler-room_169016-53010.jpg",
          alt: "The technician checking the heating system in the boiler room",
        },
        {
          src: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721547.jpg",
          alt: "Plumbing professional doing his job",
        },
        {
          src: "http://img.b2bpic.net/free-photo/female-plumber-working-fix-problems-client-s-house_23-2150990726.jpg",
          alt: "Female plumber working to fix problems at client's house",
        },
      ]}
      avatarText="Trusted by 500+ Local Families"
      marqueeItems={[
        {
          type: "text",
          text: "24/7 Emergency Repairs",
        },
        {
          type: "text",
          text: "Licensed Gasfitters",
        },
        {
          type: "text",
          text: "Auckland Wide",
        },
        {
          type: "text",
          text: "Certified Plumbing",
        },
        {
          type: "text",
          text: "Quality Guaranteed",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Plumbing",
          description: "Expert maintenance, repair, and installation for all residential needs.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumbing-repair-service_181624-27146.jpg?_wi=1",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721566.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/man-cleaning-kitchen-rack-with-pull-out-faucet-sprayer-rinsing-drainer_169016-69667.jpg?_wi=2",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Gasfitting",
          description: "Certified gasfitting services for safety and efficiency.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721526.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-working-as-plumber_23-2150746388.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-adult-builder-man-uniform-looks-points-camera-olive-green_141793-69352.jpg?_wi=1",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Drainage",
          description: "Unblocking, repair, and inspection of all drainage systems.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumber-repair-experienced-attentive-middleaged-man-examining-bottom-kitchen-sink_259150-58266.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumber-assembling-pipe_1098-17772.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-businessman-pointing-with-finger_1262-3108.jpg?_wi=1",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Maintenance",
          description: "Ongoing care to prevent emergency issues in your property.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721545.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-installs-heating-system-house-checks-pipes-with-wrench_169016-55595.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/contemporary-house-architecture_23-2151050996.jpg?_wi=1",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Commercial Plumbing",
          description: "Specialized large-scale plumbing for businesses and fit-outs.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/household-repair-middle-aged-man-inspecting-pipe-touching-hand-sink-stylish-modern-kitchen_259150-58265.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-engaged-household-task_23-2151741241.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-working-as-plumber_23-2150746298.jpg",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Bathroom Refurbishment",
          description: "Complete bathroom upgrades designed for long-lasting quality.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990735.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990698.jpg?_wi=1",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/technician-checking-heating-system-boiler-room_169016-55519.jpg?_wi=1",
          imageAlt: "plumbing repair services modern house",
        },
      ]}
      showStepNumbers={false}
      title="Professional Plumbing & Gas Services"
      description="Comprehensive solutions tailored to your residential or commercial needs."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Reliable Work. Honest Service. Quality Results.",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/smiling-adult-builder-man-uniform-looks-points-camera-olive-green_141793-69352.jpg",
        },
      ]}
    />
  </div>

  <div id="why-choose" data-section="why-choose">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "24/7",
          title: "Emergency Support",
          items: [
            "Always available when you need us most.",
          ],
        },
        {
          id: "m2",
          value: "Local",
          title: "Auckland Experts",
          items: [
            "Flatbush local family business.",
          ],
        },
        {
          id: "m3",
          value: "Licensed",
          title: "Certified Trades",
          items: [
            "Qualified and insured professionals.",
          ],
        },
      ]}
      title="Why Grover Plumbing?"
      description="Commitment to excellence and local expertise in every job we undertake."
    />
  </div>

  <div id="process" data-section="process">
      <FeatureCardNine
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Contact Us",
          description: "Give us a call or send a request online anytime.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990698.jpg?_wi=2",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/technician-checking-heating-system-boiler-room_169016-55519.jpg?_wi=2",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/man-cleaning-kitchen-rack-with-pull-out-faucet-sprayer-rinsing-drainer_169016-69667.jpg?_wi=3",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Transparent Quote",
          description: "Receive an upfront, clear breakdown of costs.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990700.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721533.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-adult-builder-man-uniform-looks-points-camera-olive-green_141793-69352.jpg?_wi=2",
          imageAlt: "plumbing repair services modern house",
        },
        {
          title: "Quality Completion",
          description: "Professional installation and cleanup every time.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990696.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990697.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-repair-service_181624-27146.jpg?_wi=2",
          imageAlt: "plumbing repair services modern house",
        },
      ]}
      showStepNumbers={true}
      title="How We Work"
      description="A seamless 3-step approach to get your plumbing back on track."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          handle: "Flatbush Resident",
          testimonial: "Excellent service and very clear communication. Fixed our leak fast.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-businessman-pointing-with-finger_1262-3108.jpg?_wi=2",
        },
        {
          id: "2",
          name: "David Chen",
          handle: "Homeowner",
          testimonial: "Very professional and tidy. Would highly recommend Ashok and his team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg",
        },
        {
          id: "3",
          name: "Jane Wilson",
          handle: "Auckland Central",
          testimonial: "Great work on our bathroom renovation project. Everything looks perfect.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-eating-berries-street_23-2150163558.jpg",
        },
        {
          id: "4",
          name: "Peter Ross",
          handle: "Business Owner",
          testimonial: "Our commercial fit-out was completed on time and exactly to budget.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-attractive-woman-showing-thumb-up-outdoors_1262-12526.jpg",
        },
        {
          id: "5",
          name: "Elena Torres",
          handle: "Flatbush Resident",
          testimonial: "Prompt and reliable. Finally, a plumber I can trust.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-student-girl-with-gathered-hair-make-up-relaxing-home-after-lectures-university-attractive-cheerful-young-woman-blue-dress-sitting-comfortable-couch-with-joyful-relaxed-smile_343059-2102.jpg",
        },
      ]}
      showRating={true}
      title="Trusted by Local Homeowners"
      description="See why our customers in Auckland choose us for all their plumbing needs."
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Need a Reliable Plumber in Auckland?"
      description="Get fast, professional plumbing and gas services from a trusted local expert."
      buttonText="Request a Quote"
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302672.jpg"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Get in Touch"
      description="Call us today at 021 217 5788 or send a message below for a free, no-obligation quote."
      imageSrc="http://img.b2bpic.net/free-photo/contemporary-house-architecture_23-2151050996.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Plumbing",
              href: "#services",
            },
            {
              label: "Gasfitting",
              href: "#services",
            },
            {
              label: "Drainage",
              href: "#services",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Grover Plumbing and Gas Limited"
      copyrightText="© 2025 Grover Plumbing and Gas Limited. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
