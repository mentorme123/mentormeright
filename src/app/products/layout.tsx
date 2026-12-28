import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | MentorMe",
  description:
    "Explore MentorMe career assessments, Commerce and Management assessment, science pathways, placement readiness, CareerAI Lens and Career Simulator.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
