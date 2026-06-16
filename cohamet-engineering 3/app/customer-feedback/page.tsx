import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CustomerFeedbackForm } from "@/components/forms/CustomerFeedbackForm";

export const metadata: Metadata = {
  title: "Customer Feedback Survey",
  description: "Share your feedback on Cohamet Engineering's products and services.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/customer-feedback" },
};

export default function CustomerFeedbackPage() {
  return (
    <>
      <PageHero
        title="Customer Feedback Survey"
        subtitle="Your feedback helps us maintain the quality and precision our customers rely on. It only takes a couple of minutes."
        current="Customer Feedback"
      />
      <section className="bg-mist py-14">
        <Container className="max-w-3xl">
          <CustomerFeedbackForm />
        </Container>
      </section>
    </>
  );
}
