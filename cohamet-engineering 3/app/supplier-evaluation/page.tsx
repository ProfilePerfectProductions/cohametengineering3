import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SupplierEvaluationForm } from "@/components/forms/SupplierEvaluationForm";

export const metadata: Metadata = {
  title: "Supplier Evaluation",
  description:
    "Supplier evaluation form (CQF008AE) for prospective Cohamet Engineering suppliers.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/supplier-evaluation" },
};

export default function SupplierEvaluationPage() {
  return (
    <>
      <PageHero
        title="Supplier Evaluation"
        subtitle="Thank you for your interest in working with Cohamet Engineering. Please complete the details below so we can consider you as part of our supply chain. Form reference: CQF008AE."
        current="Supplier Evaluation"
      />
      <section className="bg-mist py-14">
        <Container className="max-w-3xl">
          <SupplierEvaluationForm />
        </Container>
      </section>
    </>
  );
}
