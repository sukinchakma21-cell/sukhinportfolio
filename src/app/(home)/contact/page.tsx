import ContactPageComponent from "@/module/contact/ContactPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sukhin Chakma | Services",
  description: "Sukhin Chakma Portfolio",
};

export default async function ContactPage() {
  return <ContactPageComponent />;
}
