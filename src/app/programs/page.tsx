"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import TextAbout from "@/components/sections/about/TextAbout";
import ContactText from "@/components/sections/contact/ContactText";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Info, Zap } from "lucide-react";

export default function ProgramsPage() {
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
          tag="Recovery Programs"
          tagIcon={Info}
          title="Our specialized recovery programs are designed for different recovery needs and life circumstances. Each program combines expert physiotherapy, personalized training, and evidence-based rehabilitation techniques to help you achieve your recovery goals."
          useInvertedBackground={false}
          buttons={[
            {
              text: "Book Now",
              href: "booking",
            },
          ]}
        />
      </div>

      {/* Programs Section */}
      <div id="programs" data-section="programs">
        <ProductCardOne
          title="Recovery Programs"
          description="Personalized rehabilitation programs designed for different recovery needs and life circumstances."
          tag="Programs"
          tagIcon={Zap}
          products={[
            {
              id: "1",
              name: "Personalized Rehab Programs",
              price: "Custom Assessment",
              imageSrc: "http://img.b2bpic.net/free-photo/retirement-senior-man-sitting-yoga-mat-stretching-legs-muscles-using-resistance-elastic-band-training-body-flexibility-pensioner-sportswear-slimming-weight-muscle-training-living-room_482257-15928.jpg?_wi=3",
              imageAlt: "Personalized rehabilitation program",
            },
            {
              id: "2",
              name: "Senior Rehabilitation Fitness",
              price: "Specialized Care",
              imageSrc: "http://img.b2bpic.net/free-photo/retirement-senior-man-sitting-yoga-mat-stretching-legs-muscles-using-resistance-elastic-band-training-body-flexibility-pensioner-sportswear-slimming-weight-muscle-training-living-room_482257-15928.jpg?_wi=4",
              imageAlt: "Senior rehabilitation fitness",
            },
            {
              id: "3",
              name: "Sports Injury Recovery",
              price: "Athlete-Focused",
              imageSrc: "http://img.b2bpic.net/free-photo/female-patient-hanging-suspensions-rehabilitation-center_169016-41366.jpg?_wi=3",
              imageAlt: "Sports injury recovery program",
            },
            {
              id: "4",
              name: "Chronic Pain Recovery Programs",
              price: "Long-term Support",
              imageSrc: "http://img.b2bpic.net/free-photo/doctor-helping-patient-rehabilitation_23-2150321560.jpg?_wi=5",
              imageAlt: "Chronic pain management program",
            },
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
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
          imageSrc="http://img.b2bpic.net/free-photo/woman-having-rehabilitation-after-injury-physiotherapy-room_1157-38498.jpg?_wi=4"
          imageAlt="Revive Rehab Gym facility"
          logoText="Revive Rehab Gym"
          copyrightText="© 2025 Revive Rehab Gym. All rights reserved."
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Injury Rehabilitation",
                  href: "/services",
                },
                {
                  label: "Post-Surgery Recovery",
                  href: "/services",
                },
                {
                  label: "Pain Management",
                  href: "/services",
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