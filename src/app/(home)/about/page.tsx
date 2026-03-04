import AboutPageComponent from "@/module/about/AboutComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sukhin Chakma | About",
  description: "Sukhin Chakma Portfolio",
};

export default async function AboutPage() {
  return <AboutPageComponent />;
}
