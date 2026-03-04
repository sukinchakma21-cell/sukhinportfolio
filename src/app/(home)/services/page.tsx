import ServicesComponent from "@/module/services/ServicesComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sukhin Chakma | Services",
  description: "Sukhin Chakma Portfolio",
};

export default async function ServicesPage() {
  return <ServicesComponent />;
}
