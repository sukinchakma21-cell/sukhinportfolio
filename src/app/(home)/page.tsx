import Home from "@/module/home/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sukhin Chakma | Home",
  description: "Sukhin Chakma Portfolio",
};

export default async function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
