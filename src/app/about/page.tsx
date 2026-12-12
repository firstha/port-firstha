import { PageHeader } from "@/components/layout/PageHeader";
import { AboutContent } from "@/components/sections/AboutContent";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata = {
  title: "About",
  description:
    "Tentang Firstha Noventia Sari, mahasiswa Informatika dengan latar belakang Rekayasa Perangkat Lunak dan minat di bidang teknologi.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        <PageHeader
          eyebrow="About"
          title="Kenalan lebih dekat, yuks!"
          description="Mengenal dunia teknologi melalui pemrograman, dan terus bertumbuh lewat pengalaman, proses belajar, serta karya."
        />
        <AboutContent />
      </section>

      <SkillsSection />
    </main>
  );
}