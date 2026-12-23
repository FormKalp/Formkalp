import LoaderAndControls from '@/components/LoaderAndControls';
import Header from '@/components/Header';
import HomeSection from '@/components/HomeSection';
import FormLabSection from '@/components/FormLabSection';
import LazyRchitectSection from '@/components/LazyRchitectSection';
import StoreSection from '@/components/StoreSection';
import ManufacturingSection from '@/components/ManufacturingSection';
import ManifestoSection from '@/components/ManifestoSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <LoaderAndControls />
      <Header />

      <main id="main-content">
        <HomeSection />
        <FormLabSection />
        <LazyRchitectSection />
        <StoreSection />
        <ManufacturingSection />
        <ManifestoSection />
      </main>

      <Footer />
    </>
  );
}
