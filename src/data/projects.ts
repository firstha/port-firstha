import type { Project } from "@/domain/types";

export const projects: readonly Project[] = [
  {
    title: "Membership Landing Page",
    description:
      "Landing page membership yang responsif dengan komponen UI reusable dan optimasi performa.",
    status: "active",
    href: "https://educaping.id",
    repoHref: "https://github.com/firstha",
    tech: ["Vue.js", "JavaScript", "Inertia.js", "Laravel", "Vite", "Axios", "REST API", "Tailwind CSS"],
     cover: {
      src: "/project/project1.jpeg",
      alt: "Screenshot Landing Page",
    },
  },
  {
    title: "Sistem Aspirasi Sekolah",
    description:
      "Pelaporan dan pengelolaan pengaduan fasilitas sekolah.",
    status: "active",
    href: "https://aspirasi.vercel.app/",
    repoHref: "https://github.com/firstha/SistemAspirasi-Native",
    tech: ["PHP", "MySQL", "CSS", "Javascript", "Bootstrap" ],
     cover: {
      src: "/project/project2.jpeg",
      alt: "Sistem Aspirasi Sekolah",
    },
  },
] as const;

