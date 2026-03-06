"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import {
  Info,
  Users,
  Heart,
  Zap,
  TrendingUp,
  Activity,
  Bandage,
  Stethoscope,
  Home,
} from "lucide-react";

export default function AboutPage() {
  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Injury Rehabilitation", href: "/" },
        { label: "Post-Surgery Recovery", href: "/" },
        { label: "Pain Management", href: "/" },
        { label: "Sports Recovery", href: "/" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Our Team", href: "/about" },
        { label: "Testimonials", href: "/" },
        { label: "FAQ", href: "/" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Book Assessment", href: "/" },
        { label: "Contact Us", href: "/about" },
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
          navItems={[
            { name: "Home", id: "/" },
            { name: "Services", id: "/#services" },
            { name: "Programs", id: "/#programs" },
            { name: "Testimonials", id: "/#testimonials" },
          ]}
          button={{ text: "Book Assessment", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="About Revive"
          tagIcon={Info}
          tagAnimation="opacity"
          title="We believe recovery is a journey, not a destination. Our mission is to empower individuals to rebuild strength, restore mobility, and reclaim their lives through compassionate, evidence-based rehabilitation care. With experienced physiotherapists and modern therapeutic equipment, we create personalized pathways to wellness for every client."
          useInvertedBackground={false}
          buttons={[
            { text: "Our Approach", href: "/" },
            { text: "Book Assessment", href: "#contact" },
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <FeatureCardTwentyFive
          title="Our Team"
          description="Experienced physiotherapists and rehabilitation specialists dedicated to your recovery success."
          tag="Our Team"
          tagIcon={Users}
          tagAnimation="slide-up"
          features={[
            {
              title: "Expert Physiotherapists",
              description: "Licensed and certified professionals with years of experience in rehabilitation and therapeutic exercise. Our physiotherapists stay current with the latest evidence-based treatment approaches.",
              icon: Stethoscope,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/doctor-starting-meeting-treatment-center-discuss-future-care-plans_482257-112495.jpg?_wi=2",
                  imageAlt: "Professional physiotherapy team",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=8",
                  imageAlt: "Compassionate rehabilitation care",
                },
              ],
            },
            {
              title: "Certified Strength Coaches",
              description: "Specialized trainers focusing on rebuilding strength and functional fitness. They design progressive programs that safely guide you through each stage of recovery.",
              icon: Zap,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=9",
                  imageAlt: "Strength training expertise",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=5",
                  imageAlt: "Professional fitness coaching",
                },
              ],
            },
            {
              title: "Supportive Care Coordinators",
              description: "Our team goes beyond exercise—we provide emotional support and practical guidance throughout your recovery journey. We celebrate your milestones and keep you motivated.",
              icon: Heart,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/doctor-helping-patient-rehabilitation_23-2150321560.jpg?_wi=3",
                  imageAlt: "Supportive rehabilitation care",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/personal-trainer-assisting-woman-with-disabilities-her-workout-sports-rehab-centre-with-physiotherapists-patients-working-together-towards-healing_1321-3632.jpg?_wi=2",
                  imageAlt: "Team support and guidance",
                },
              ],
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="values" data-section="values">
        <MetricCardEleven
          title="Our Values"
          description="What drives us to deliver exceptional rehabilitation and recovery experiences."
          tag="Core Values"
          tagIcon={Heart}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",
              value: "Patient-Centered",
              title: "Your Recovery Comes First",
              description: "Every decision we make prioritizes your healing and well-being",
              imageSrc: "http://img.b2bpic.net/free-photo/young-asian-female-daughter-visit-elderly-senior-woman-patient-mother-hospital-support-motivate-healthcare-medical-concept_554837-56.jpg?_wi=2",
              imageAlt: "Patient-centered care approach",
            },
            {
              id: "2",
              value: "Evidence-Based",
              title: "Scientific Approach",
              description: "Our programs are grounded in latest rehabilitation research and best practices",
              imageSrc: "http://img.b2bpic.net/free-photo/doctor-starting-meeting-treatment-center-discuss-future-care-plans_482257-112495.jpg?_wi=3",
              imageAlt: "Evidence-based rehabilitation",
            },
            {
              id: "3",
              value: "Compassionate",
              title: "We Care Deeply",
              description: "Beyond physical therapy, we provide emotional support and genuine compassion for your journey",
              imageSrc: "http://img.b2bpic.net/free-photo/adult-woman-therapy-session_23-2148758727.jpg?_wi=2",
              imageAlt: "Compassionate care and support",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/woman-having-rehabilitation-after-injury-physiotherapy-room_1157-38498.jpg?_wi=2"
          imageAlt="Revive Rehab Gym facility"
          logoText="Revive Rehab Gym"
          copyrightText="© 2025 Revive Rehab Gym. All rights reserved."
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}