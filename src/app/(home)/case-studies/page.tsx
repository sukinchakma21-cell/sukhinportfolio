import CaseStadiesPageComponent from "@/module/caseStadies/CaseStadiesPageComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sukhin Chakma | Case Stadies",
  description: "Sukhin Chakma Portfolio",
};

export default async function CaseStadies() {
  return <CaseStadiesPageComponent />;
}
