"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardDashboard from "@/components/sections/hero/HeroBillboardDashboard";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactText from "@/components/sections/contact/ContactText";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import {
  Heart,
  Bandage,
  Stethoscope,
  Activity,
  Zap,
  TrendingUp,
  Star,
  CheckCircle,
  ArrowLeftRight,
  Send,
  Home,
  Users,
  MessageSquareText,
  Settings,
  CircleDollarSign,
  Info,
} from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "#services" },
    { name: "Programs", id: "#programs" },
    { name: "Testimonials", id: "#testimonials" },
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
        { label: "About Us", href: "/about" },
        { label: "Our Team", href: "/about" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Book Assessment", href: "#contact" },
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
            { name: "Services", id: "#services" },
            { name: "Programs", id: "#programs" },
            { name: "Testimonials", id: "#testimonials" },
          ]}
          button={{ text: "Book Assessment", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardDashboard
          background={{ variant: "radial-gradient" }}
          tag="Recovery & Wellness"
          tagIcon={Heart}
          tagAnimation="slide-up"
          title="Recover Stronger. Move Better. Live Pain Free."
          description="Professional rehabilitation and recovery programs designed to help you heal from injuries, surgery, and chronic pain. Our experienced physiotherapists and trainers provide personalized care every step of your recovery journey."
          buttons={[
            { text: "Book Assessment", href: "#contact" },
            { text: "Start Recovery", href: "#services" },
          ]}
          buttonAnimation="slide-up"
          dashboard={{
            title: "Recovery Progress Hub",
            logoIcon: Zap,
            imageSrc: "http://img.b2bpic.net/free-photo/woman-physiotherapy-making-physical-exercises-with-qualified-therapist_1157-38669.jpg",
            searchPlaceholder: "Search programs...",
            buttons: [
              { text: "View Programs", href: "#programs" },
              { text: "Learn More", href: "/about" },
            ],
            sidebarItems: [
              { icon: Home },
              { icon: Activity, active: true },
              { icon: Users },
            ],
            stats: [
              {
                title: "Recovery Success Rate",
                values: [92, 94, 96],
                valueSuffix: "%",
                description: "Client satisfaction",
              },
              {
                title: "Programs Offered",
                values: [15, 18, 20],
                description: "Specialized recovery options",
              },
              {
                title: "Active Clients",
                values: [250, 350, 450],
                description: "People recovering with us",
              },
            ],
            chartTitle: "Recovery Milestones",
            chartData: [
              { value: 75 },
              { value: 85 },
              { value: 92 },
              { value: 88 },
              { value: 95 },
            ],
            listTitle: "Recent Success Stories",
            listItems: [
              {
                icon: CheckCircle,
                title: "Post-Surgery Recovery Complete",
                status: "Recovered",
              },
              {
                icon: Zap,
                title: "Strength Milestone Reached",
                status: "Achieved",
              },
              {
                icon: Activity,
                title: "Mobility Goals Exceeded",
                status: "Success",
              },
            ],
          }}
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
            { text: "Meet Our Team", href: "/about" },
            { text: "Our Approach", href: "#services" },
          ]}
        />
      </div>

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
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=1",
                  imageAlt: "Physiotherapy rehabilitation session",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=1",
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
                  imageSrc: "http://img.b2bpic.net/free-photo/personal-trainer-assisting-woman-with-disabilities-her-workout-sports-rehab-centre-with-physiotherapists-patients-working-together-towards-healing_1321-3632.jpg?_wi=1",
                  imageAlt: "Post-surgery rehabilitation",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=2",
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
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=3",
                  imageAlt: "Assisted physiotherapy training",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=2",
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
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=3",
                  imageAlt: "Flexibility therapy session",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=4",
                  imageAlt: "Range of motion training",
                },
              ],
            },
            {
              title: "Strength & Conditioning for Recovery",
              description: "Progressive strength-building programs designed specifically for rehabilitation. We rebuild functional strength while protecting healing tissues.",
              icon: Activity,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=5",
                  imageAlt: "Strength training recovery",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/workout-with-personal-trainer-client-smiles_23-2148795185.jpg?_wi=4",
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
                  imageSrc: "http://img.b2bpic.net/free-photo/doctor-helping-patient-rehabilitation_23-2150321560.jpg?_wi=1",
                  imageAlt: "Pain management therapy",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=6",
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

      <div id="programs" data-section="programs">
        <ProductCardOne
          title="Recovery Programs"
          description="Personalized rehabilitation programs designed for different recovery needs and life circumstances."
          tag="Programs"
          tagIcon={Zap}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",
              name: "Personalized Rehab Programs",
              price: "Custom Assessment",
              imageSrc: "http://img.b2bpic.net/free-photo/retirement-senior-man-sitting-yoga-mat-stretching-legs-muscles-using-resistance-elastic-band-training-body-flexibility-pensioner-sportswear-slimming-weight-muscle-training-living-room_482257-15928.jpg?_wi=1",
              imageAlt: "Personalized rehabilitation program",
            },
            {
              id: "2",
              name: "Senior Rehabilitation Fitness",
              price: "Specialized Care",
              imageSrc: "http://img.b2bpic.net/free-photo/retirement-senior-man-sitting-yoga-mat-stretching-legs-muscles-using-resistance-elastic-band-training-body-flexibility-pensioner-sportswear-slimming-weight-muscle-training-living-room_482257-15928.jpg?_wi=2",
              imageAlt: "Senior rehabilitation fitness",
            },
            {
              id: "3",
              name: "Sports Injury Recovery",
              price: "Athlete-Focused",
              imageSrc: "http://img.b2bpic.net/free-photo/female-patient-hanging-suspensions-rehabilitation-center_169016-41366.jpg?_wi=1",
              imageAlt: "Sports injury recovery program",
            },
            {
              id: "4",
              name: "Chronic Pain Recovery Programs",
              price: "Long-term Support",
              imageSrc: "http://img.b2bpic.net/free-photo/doctor-helping-patient-rehabilitation_23-2150321560.jpg?_wi=2",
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

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          title="Our Impact"
          description="Proven results from our comprehensive rehabilitation and recovery programs."
          tag="Results"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",
              value: "96%",
              title: "Recovery Success Rate",
              description: "Clients achieving their rehabilitation goals",
              imageSrc: "http://img.b2bpic.net/free-photo/doctor-starting-meeting-treatment-center-discuss-future-care-plans_482257-112495.jpg?_wi=1",
              imageAlt: "Successful rehabilitation team",
            },
            {
              id: "2",
              value: "2,500+",
              title: "Clients Recovered",
              description: "Lives improved through our programs",
              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doctors-appointment-with-rehabilitologist_169016-40101.jpg?_wi=7",
              imageAlt: "Client recovery journey",
            },
            {
              id: "3",
              value: "15+",
              title: "Specialized Programs",
              description: "Tailored recovery solutions available",
              imageSrc: "http://img.b2bpic.net/free-photo/female-patient-hanging-suspensions-rehabilitation-center_169016-41366.jpg?_wi=2",
              imageAlt: "Specialized rehabilitation program",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="Success Stories"
          description="Real stories from clients who've transformed their lives through our rehabilitation programs."
          tag="Testimonials"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              handle: "Post-Surgery Recovery",
              testimonial: "After my knee surgery, I was worried I'd never move normally again. The team at Revive helped me regain full mobility in just 4 months. Their personalized approach made all the difference in my recovery journey.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-asian-female-daughter-visit-elderly-senior-woman-patient-mother-hospital-support-motivate-healthcare-medical-concept_554837-56.jpg?_wi=1",
              imageAlt: "Sarah Johnson",
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "Chronic Pain Management",
              testimonial: "I've struggled with chronic back pain for years. The pain management program here actually works! I'm finally pain-free and can enjoy life again. Highly recommend Revive Rehab Gym.",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-two-female-friends-with-different-ages-outdoors_52683-101125.jpg",
              imageAlt: "Michael Chen",
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              handle: "Sports Injury Recovery",
              testimonial: "As a competitive athlete, I needed someone who understood my goals. The sports rehabilitation program got me back to training safely and stronger than before. Thank you, Revive!",
              imageSrc: "http://img.b2bpic.net/free-photo/adult-woman-therapy-session_23-2148758727.jpg?_wi=1",
              imageAlt: "Emily Rodriguez",
            },
            {
              id: "4",
              name: "David Kim",
              handle: "Senior Rehabilitation",
              testimonial: "At 72, I thought my active days were behind me. The senior fitness program proved me wrong! I feel stronger, more mobile, and confident in my daily activities. Best decision I made.",
              imageSrc: "http://img.b2bpic.net/free-photo/woman-going-through-abortion-process_23-2149518211.jpg",
              imageAlt: "David Kim",
            },
            {
              id: "5",
              name: "Jennifer Lewis",
              handle: "Injury Rehabilitation",
              testimonial: "After my shoulder injury, I was intimidated by the recovery process. The physiotherapists at Revive made me feel supported and educated throughout. My shoulder is fully recovered!",
              imageSrc: "http://img.b2bpic.net/free-photo/nurse-wearing-uniform-stethoscope-smiling-cheerful-looking-happy-making-rock-symbols-with-fingers-isolated-green_141793-19354.jpg",
              imageAlt: "Jennifer Lewis",
            },
            {
              id: "6",
              name: "Robert Martinez",
              handle: "Strength Rebuilding",
              testimonial: "The personalized approach to rebuilding my strength was exactly what I needed. Every session was thoughtfully structured, and I could see my progress week after week. Revive changed my life!",
              imageSrc: "http://img.b2bpic.net/free-photo/elder-covid-recovery-center-female-doctor-looking-through-window-with-copy-space_23-2148847827.jpg",
              imageAlt: "Robert Martinez",
            },
          ]}
          animationType="slide-up"
          speed={40}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our rehabilitation and recovery services."
          useInvertedBackground={false}
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "How do I get started with rehabilitation?",
              content: "Getting started is easy! Simply book an initial assessment with one of our physiotherapists. During this consultation, we'll evaluate your condition, discuss your goals, and create a personalized recovery plan tailored to your specific needs.",
            },
            {
              id: "2",
              title: "How long does recovery typically take?",
              content: "Recovery timelines vary based on the type and severity of your injury or condition. During your initial assessment, we'll provide an estimated recovery timeline. Most clients see significant improvements within 4-12 weeks with consistent participation.",
            },
            {
              id: "3",
              title: "What should I bring to my first appointment?",
              content: "Please bring any medical documentation, imaging results (X-rays, MRI), and a list of medications you're taking. Wear comfortable, loose-fitting clothing that allows for easy movement. If possible, bring a family member for support.",
            },
            {
              id: "4",
              title: "Do you work with insurance companies?",
              content: "Yes! We work with most major insurance providers. We recommend contacting us before your first visit so we can verify your coverage and help you understand your benefits and any out-of-pocket costs.",
            },
            {
              id: "5",
              title: "Can rehabilitation help chronic pain?",
              content: "Absolutely! Our chronic pain management programs combine therapeutic exercise, manual therapy, and pain education to help manage chronic conditions. Many clients experience significant pain relief within weeks of starting our programs.",
            },
            {
              id: "6",
              title: "Is there an age limit for our programs?",
              content: "No age limit! We serve clients from young athletes to seniors. Our programs are customized to accommodate different age groups and fitness levels. We have specialized senior rehabilitation and youth sports recovery programs.",
            },
            {
              id: "7",
              title: "What certifications do your therapists have?",
              content: "All our physiotherapists are licensed and hold advanced certifications in rehabilitation and therapeutic exercise. Our trainers are certified strength and conditioning specialists with experience in injury recovery and post-surgical rehabilitation.",
            },
            {
              id: "8",
              title: "Can I do rehabilitation exercises at home?",
              content: "Yes! We provide detailed home exercise programs that complement your in-clinic sessions. Our therapists teach proper technique and provide written instructions and videos for home practice to accelerate your recovery.",
            },
          ]}
          faqsAnimation="blur-reveal"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to start your recovery journey? Contact us today to book your initial assessment and take the first step toward a stronger, healthier you."
          animationType="reveal-blur"
          buttons={[
            { text: "Book Assessment", href: "#contact" },
            { text: "Contact Us", href: "/about" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/woman-having-rehabilitation-after-injury-physiotherapy-room_1157-38498.jpg?_wi=1"
          imageAlt="Revive Rehab Gym facility"
          logoText="Revive Rehab Gym"
          copyrightText="© 2025 Revive Rehab Gym. All rights reserved."
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}