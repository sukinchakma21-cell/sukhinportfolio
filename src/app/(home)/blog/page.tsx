import BlogPageComponent from "@/module/blog/BlogPageComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sukhin Chakma | Blog",
  description: "Sukhin Chakma Portfolio",
};

export default async function ServicesPage() {
  return <BlogPageComponent />;
}
