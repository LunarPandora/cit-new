import type { Metadata } from "next";
import { EditorialPage } from "@/components/editorial/EditorialPage";

export const metadata: Metadata = {
  title: "Calvin Institute of Technology | God's People for God's Glory",
  description:
    "The CIT homepage study, built in Next.js: the verse, the six parts, the study programmes, the costs and the public record.",
};

export default function EditorialIndexPage() {
  return <EditorialPage />;
}
