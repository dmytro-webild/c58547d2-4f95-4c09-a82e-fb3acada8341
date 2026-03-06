"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactText from "@/components/sections/contact/ContactText";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";

export default function BookingPage() {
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

      <div id="booking-hero" data-section="booking-hero">
        <ContactText
          text="Schedule Your Assessment Today. Our expert physiotherapists are ready to create your personalized recovery plan. Book your initial consultation and take the first step toward a stronger, healthier you."
          animationType="reveal-blur"
          buttons={[
            { text: "Schedule Now", href: "#" },
            { text: "Learn More", href: "/" },
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="booking-faq" data-section="booking-faq">
        <FaqSplitText
          sideTitle="Booking & Assessment Information"
          sideDescription="Everything you need to know about scheduling your first visit and what to expect during your initial assessment."
          useInvertedBackground={false}
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "How do I book an assessment?",
              content: "You can book your assessment directly through our online scheduling system on this page, or call us at your preferred time. We offer flexible scheduling throughout the week, including early morning and evening appointments.",
            },
            {
              id: "2",
              title: "How long does an initial assessment take?",
              content: "Your initial assessment typically takes 45-60 minutes. This includes a detailed evaluation of your condition, discussion of your goals, medical history review, and development of your personalized recovery plan.",
            },
            {
              id: "3",
              title: "What documents should I bring?",
              content: "Please bring any medical imaging (X-rays, MRI, CT scans), surgical reports if applicable, a list of current medications, and your health insurance card. Having these documents readily available helps us provide the most accurate assessment.",
            },
            {
              id: "4",
              title: "Can I reschedule or cancel my appointment?",
              content: "Yes, you can reschedule or cancel your appointment up to 24 hours before your scheduled time with no penalty. Simply log into your booking account or contact us directly.",
            },
            {
              id: "5",
              title: "Do I need a doctor's referral?",
              content: "While not required, having a referral from your physician can be helpful and may assist with insurance coverage. Many of our clients self-refer directly to us based on recommendations.",
            },
            {
              id: "6",
              title: "What is your cancellation policy?",
              content: "We offer a 24-hour cancellation policy at no charge. Cancellations within 24 hours may result in a cancellation fee. We understand that unexpected situations arise, so please contact us as soon as possible.",
            },
          ]}
          faqsAnimation="blur-reveal"
          animationType="smooth"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/woman-having-rehabilitation-after-injury-physiotherapy-room_1157-38498.jpg?_wi=5"
          imageAlt="Revive Rehab Gym facility"
          logoText="Revive Rehab Gym"
          copyrightText="© 2025 Revive Rehab Gym. All rights reserved."
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}