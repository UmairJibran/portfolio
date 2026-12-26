import type { Metadata } from "next";

const description =
  "Software Umair Jibran has built — product work on CarePortals, PuppyDog.io, meraID and Afterwork, open-source tools, and a non-profit site — with the Node.js, TypeScript, AWS, GCP and LLM stack behind each one.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    title: "Projects · Umair Jibran",
    description,
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "Projects · Umair Jibran",
    description,
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
