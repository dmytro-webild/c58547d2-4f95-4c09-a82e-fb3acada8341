"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactText from "@/components/sections/contact/ContactText";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import FooterMedia from "@/components/sections/footer/FooterMedia";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/" },
    { name: "Programs", id: "/" },
    { name: "Testimonials", id: "/" },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Injury Rehabilitation", href: "#services" },
        { label: "Post-Surgery Recovery", href: "#services" },
        { label: "Pain Management", href: "#services" },
        { label: "Sports Recovery", href: "#programs" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "#about" },
        { label: "Our Team", href: "#about" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Book Assessment", href: "/booking" },
        { label: "Contact Us", href: "/contact" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
      ],
    },
  ];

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
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Revive Rehab Gym"
          navItems={navItems}
          button={{ text: "Book Assessment", href: "/booking" }}
          animateOnLoad={true}
        />
      </div>

      <div id="contact-hero" data-section="contact-hero">
        <ContactText
          text="Get in Touch With Our Team. Have questions about our rehabilitation programs or ready to start your recovery journey? Contact us today and let's discuss how we can help you achieve your wellness goals."
          animationType="reveal-blur"
          buttons={[
            { text: "Email Us", href: "mailto:info@reviverehab.com" },
            { text: "Call Now", href: "tel:+1234567890" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="contact-info" data-section="contact-info">
        <MetricCardEleven
          title="Contact Information"
          description="Reach out to us through any of these channels or visit our facility."
          tag="Get In Touch"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          metrics={[
            {
              id: "1",
              value: "Phone",
              title: "Give Us a Call",
              description: "+1 (555) 123-4567",
              imageSrc: "http://img.b2bpic.net/free-photo/doctor-starting-meeting-treatment-center-discuss-future-care-plans_482257-112495.jpg?_wi=4",
              imageAlt: "Professional consultation",
            },
            {
              id: "2",
              value: "Email",
              title: "Send Us a Message",
              description: "info@reviverehab.com",
              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=16",
              imageAlt: "Contact support",
            },
            {
              id: "3",
              value: "Hours",
              title: "When We're Open",
              description: "Mon-Fri: 8am-6pm, Sat: 9am-2pm",
              imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=10",
              imageAlt: "Facility hours",
            },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/woman-having-rehabilitation-after-injury-physiotherapy-room_1157-38498.jpg?_wi=6"
          imageAlt="Revive Rehab Gym facility"
          logoText="Revive Rehab Gym"
          copyrightText="© 2025 Revive Rehab Gym. All rights reserved."
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}