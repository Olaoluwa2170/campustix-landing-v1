import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    question: "How do I create an account?",
    answer:
      "To create an account, click on the 'Access' button in the top right corner of our website or 'Create Event' button if you want to create an Event. Fill in your details in the registration form and click 'Create Account'.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. For enterprise customers, we also offer invoice-based payments with net-30 terms.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes, you can cancel your subscription at any time from your account settings. Once canceled, you'll continue to have access to your subscription until the end of your current billing period. We don't offer refunds for partial months.",
  },
  {
    question: "How do I reset my password?",
    answer:
      "To reset your password, click on the 'Login' button, then select 'Forgot Password'. Enter the email address associated with your account, and we'll send you instructions to reset your password. For security reasons, the reset link expires after 24 hours.",
  },
  {
    question: "Do you offer discounts for non-profit organizations?",
    answer:
      "Yes, we offer special pricing for registered non-profit organizations. Please contact our sales team with proof of your non-profit status, and we'll provide you with information about our discount program.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "Our customer support team is available 24/7. You can reach us through the following channels: \n      - Email: support@example.com \n      - Live chat: Available on our website \n      - Phone: +1 (800) 123-4567 (Monday to Friday, 9 AM - 5 PM EST)",
  },
  {
    question: "Is my data secure with your service?",
    answer:
      "Yes, we take data security very seriously. All data is encrypted both in transit and at rest. We use industry-standard security protocols and regularly undergo security audits. Our platform is GDPR compliant and we never share your data with third parties without your explicit consent.",
  },
];

export default function FAQ() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl dark:text-gray-400">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Find answers to the most common questions about our products and
          services.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqData.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`}>
            <AccordionTrigger className="text-left font-medium">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-12 text-center">
        <h2 className="text-xl font-semibold mb-4">Still have questions?</h2>
        <p className="text-muted-foreground mb-6">
          If you couldn't find the answer to your question, please contact our
          support team.
        </p>
        <a
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}
