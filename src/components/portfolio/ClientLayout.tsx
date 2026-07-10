'use client';

import dynamic from 'next/dynamic';

const Navigation = dynamic(() => import('@/components/portfolio/Navigation'), {
  ssr: false,
  loading: () => <div className="h-16" />,
});
const HeroSection = dynamic(() => import('@/components/portfolio/HeroSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen" />,
});
const SkillGalaxySection = dynamic(() => import('@/components/portfolio/SkillGalaxySection'), {
  ssr: false,
  loading: () => <div className="min-h-screen" />,
});
const AboutSection = dynamic(() => import('@/components/portfolio/AboutSection'), {
  ssr: false,
  loading: () => <div className="h-screen" />,
});
const AISection = dynamic(() => import('@/components/portfolio/AISection'), {
  ssr: false,
  loading: () => <div className="h-screen" />,
});
const ProjectShowcase = dynamic(() => import('@/components/portfolio/ProjectShowcase'), {
  ssr: false,
  loading: () => <div className="h-screen" />,
});
const EngineeringSections = dynamic(() => import('@/components/portfolio/EngineeringSections'), {
  ssr: false,
  loading: () => <div className="h-screen" />,
});
const CertificationsWall = dynamic(() => import('@/components/portfolio/CertificationsWall'), {
  ssr: false,
  loading: () => <div className="h-[80vh]" />,
});
const ContactSection = dynamic(() => import('@/components/portfolio/ContactSection'), {
  ssr: false,
  loading: () => <div className="h-[60vh]" />,
});
const Footer = dynamic(() => import('@/components/portfolio/Footer'), {
  ssr: false,
  loading: () => <div className="h-20" />,
});

export default function ClientLayout() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <SkillGalaxySection />
        <AboutSection />
        <AISection />
        <ProjectShowcase />
        <EngineeringSections />
        <CertificationsWall />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}