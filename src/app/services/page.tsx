"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import TextAbout from "@/components/sections/about/TextAbout";
import ContactText from "@/components/sections/contact/ContactText";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Bandage, Stethoscope, Activity, Zap, Heart, Info } from "lucide-react";

export default function ServicesPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="small"
      sizing="largeSmallSizeLargeTitles"
      background="floatingGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      {/* Navbar */}
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Revive Rehab Gym"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Services", id: "/services" },
            { name: "Programs", id: "/programs" },
            { name: "Testimonials", id: "#testimonials" },
          ]}
          button={{
            text: "Book Assessment",
            href: "booking",
          }}
          animateOnLoad={true}
        />
      </div>

      {/* About Section */}
      <div id="about" data-section="about">
        <TextAbout
          tag="About Our Services"
          tagIcon={Info}
          title="Comprehensive rehabilitation and recovery solutions tailored to your specific needs and goals. Our services combine evidence-based therapeutic techniques with compassionate care to help you achieve optimal recovery."
          useInvertedBackground={false}
          buttons={[
            {
              text: "Learn More",
              href: "#services",
            },
          ]}
        />
      </div>

      {/* Services Section */}
      <div id="services" data-section="services">
        <FeatureCardTwentyFive
          title="Our Services"
          description="Comprehensive rehabilitation and recovery solutions tailored to your specific needs and goals."
          tag="Core Services"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              title: "Injury Rehabilitation",
              description: "Expert treatment and recovery protocols for acute and chronic injuries. We guide you through each phase of healing with evidence-based therapeutic techniques.",
              icon: Bandage,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=10",
                  imageAlt: "Physiotherapy rehabilitation session",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=6",
                  imageAlt: "Mobility therapy recovery",
                },
              ],
            },
            {
              title: "Post-Surgery Recovery Programs",
              description: "Specialized rehabilitation designed for post-operative recovery. We help restore function and strength following surgical procedures with careful progression.",
              icon: Stethoscope,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/personal-trainer-assisting-woman-with-disabilities-her-workout-sports-rehab-centre-with-physiotherapists-patients-working-together-towards-healing_1321-3632.jpg?_wi=3",
                  imageAlt: "Post-surgery rehabilitation",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=11",
                  imageAlt: "Recovery training session",
                },
              ],
            },
            {
              title: "Physiotherapy Assisted Training",
              description: "One-on-one and small group training sessions with licensed physiotherapists. Hands-on guidance ensures proper technique and optimal recovery outcomes.",
              icon: Activity,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=12",
                  imageAlt: "Assisted physiotherapy training",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=7",
                  imageAlt: "Therapeutic exercise session",
                },
              ],
            },
            {
              title: "Mobility & Flexibility Therapy",
              description: "Targeted stretching and mobility programs to improve range of motion, reduce stiffness, and enhance functional movement patterns.",
              icon: Zap,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=8",
                  imageAlt: "Flexibility therapy session",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=13",
                  imageAlt: "Range of motion training",
                },
              ],
            },
            {
              title: "Strength & Conditioning for Recovery",
              description: "Progressive strength-building programs designed specifically for rehabilitation. We rebuild functional strength while protecting healing tissues.",
              icon: Zap,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=14",
                  imageAlt: "Strength training recovery",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=9",
                  imageAlt: "Conditioning exercise session",
                },
              ],
            },
            {
              title: "Pain Management Programs",
              description: "Holistic approaches to managing chronic and acute pain. Combines therapeutic exercise, manual therapy, and pain education for lasting relief.",
              icon: Heart,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/doctor-helping-patient-rehabilitation_23-2150321560.jpg?_wi=4",
                  imageAlt: "Pain management therapy",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=15",
                  imageAlt: "Therapeutic recovery session",
                },
              ],
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Contact Section */}
      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to start your recovery journey? Contact us today to book your initial assessment and take the first step toward a stronger, healthier you."
          animationType="reveal-blur"
          buttons={[
            {
              text: "Book Assessment",
              href: "booking",
            },
            {
              text: "Contact Us",
              href: "#footer",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/woman-having-rehabilitation-after-injury-physiotherapy-room_1157-38498.jpg?_wi=3"
          imageAlt="Revive Rehab Gym facility"
          logoText="Revive Rehab Gym"
          copyrightText="© 2025 Revive Rehab Gym. All rights reserved."
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Injury Rehabilitation",
                  href: "#services",
                },
                {
                  label: "Post-Surgery Recovery",
                  href: "#services",
                },
                {
                  label: "Pain Management",
                  href: "#services",
                },
                {
                  label: "Sports Recovery",
                  href: "/programs",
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
                  label: "Our Team",
                  href: "#about",
                },
                {
                  label: "Testimonials",
                  href: "#testimonials",
                },
                {
                  label: "FAQ",
                  href: "#faq",
                },
              ],
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Book Assessment",
                  href: "booking",
                },
                {
                  label: "Contact Us",
                  href: "/contact",
                },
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
        />
      </div>
    </ThemeProvider>
  );
}