import { CtaBanner } from "@/components/cta-banner";
import { FeatureBadge } from "@/components/feature-badge";
import { Footer } from "@/components/footer";
import { GalleryGrid } from "@/components/gallery-grid";
import { Header } from "@/components/header";
import { HeroSplit } from "@/components/hero-split";
import { OrnamentalSection } from "@/components/ornamental-section";
import { ProcessSteps } from "@/components/process-steps";
import { StorySection } from "@/components/story-section";
import { TestimonialCard } from "@/components/testimonial-card";
import { ProductCatalogSection } from "@/components/storefront/product-catalog-section";
import {
  brandName,
  features,
  galleryItems,
  heroContent,
  heroPanels,
  navItems,
  processSteps,
  storyContent,
  testimonials
} from "@/lib/landing-data";

export const revalidate = 60;

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Header brand={brandName} navItems={navItems} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HeroSplit
          title={heroContent.title}
          subtitle={heroContent.subtitle}
          ctas={heroContent.ctas}
          panels={heroPanels}
        />

        <ProductCatalogSection />

        <OrnamentalSection
          id="tentang"
          theme="light"
          className="mt-4"
          contentClassName="lg:px-14 lg:py-12"
        >
          <StorySection
            title={storyContent.title}
            paragraphs={storyContent.paragraphs}
            buttonLabel={storyContent.buttonLabel}
          />
        </OrnamentalSection>

        <OrnamentalSection
          id="galeri"
          theme="light"
          eyebrow="Galeri Motif & Lookbook"
          title="Editorial Visual yang Menonjolkan Detail"
          description="Grid ini dibuat seperti spread majalah premium: memadukan detail motif, proses, dan presentasi busana agar brand terasa lebih hidup dan memorable."
          className="mt-4"
        >
          <GalleryGrid items={galleryItems} />
        </OrnamentalSection>

        <OrnamentalSection
          theme="dark"
          eyebrow="Nilai Utama"
          title="Keunggulan yang Membuat Batik Terasa Lebih Bernilai"
          description="Empat pilar ini menjadi dasar mengapa Mahadi Batik tampil sebagai brand seni tradisional yang tetap profesional di ruang digital modern."
          className="mt-4"
        >
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureBadge
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </OrnamentalSection>

        <OrnamentalSection
          id="proses"
          theme="light"
          eyebrow="Proses Pembuatan"
          title="Dari Gagasan hingga Menjadi Karya Siap Tampil"
          description="Penyusunan proses ini membantu brand terlihat lebih terpercaya dan memberi konteks artistik di balik tiap lembar batik."
          className="mt-4"
        >
          <ProcessSteps steps={processSteps} />
        </OrnamentalSection>

        <OrnamentalSection
          theme="light"
          eyebrow="Testimoni"
          title="Pengalaman Pelanggan yang Menghargai Detail"
          description="Nada testimoni sengaja dijaga elegan dan tidak terlalu generik agar tetap selaras dengan positioning brand heritage premium."
          className="mt-4"
        >
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <TestimonialCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </OrnamentalSection>

        <div className="mt-4">
          <CtaBanner
            title="Temukan koleksi batik yang mencerminkan karakter dan keanggunan Anda"
            description="Mahadi Batik siap menjadi fondasi visual untuk katalog yang lebih lengkap, pengalaman belanja yang lebih luas, dan presentasi brand yang semakin istimewa."
            actions={[
              { label: "Lihat Semua Koleksi", href: "#koleksi" },
              { label: "Hubungi Kami", href: "#kontak", variant: "secondary" }
            ]}
          />
        </div>

        <Footer brand={brandName} />
      </div>
    </main>
  );
}
