import ClientLayout from '@/components/portfolio/ClientLayout';

export default function Home() {
  return (
    <div className="noise-overlay relative" style={{ zIndex: 1 }} suppressHydrationWarning>
      <ClientLayout />
    </div>
  );
}