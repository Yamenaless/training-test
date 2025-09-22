import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQs = () => {
  const faqs = [
    {
      id: "faq-1",
      question: "What types of training formats do you offer?",
      answer: "We offer multiple training formats to suit your needs: in-class sessions at our training centers, live online sessions, hybrid programs combining both approaches, and self-paced online courses. All formats include the same high-quality content and expert instruction."
    },
    {
      id: "faq-2", 
      question: "How do I know which course is right for me?",
      answer: "Our expert advisors are here to help! Contact us for a free consultation where we'll assess your current skills, career goals, and learning preferences. We'll recommend the most suitable courses and learning path to achieve your objectives."
    },
    {
      id: "faq-3",
      question: "Are your certifications recognized internationally?",
      answer: "Yes, our certifications are globally recognized and accredited by leading industry bodies. Many of our courses lead to internationally recognized certifications that are valued by employers worldwide, enhancing your career prospects globally."
    },
    {
      id: "faq-4",
      question: "Can I get corporate training for my team?",
      answer: "Absolutely! We specialize in corporate training solutions tailored to your organization's specific needs. We can deliver training at your location, customize content to your industry, and provide group discounts. Contact us to discuss your requirements."
    },
    {
      id: "faq-5",
      question: "What support do I get during and after the course?",
      answer: "You'll receive comprehensive support including access to course materials, dedicated instructor support, peer learning communities, and post-course resources. Many courses also include follow-up sessions and ongoing mentorship opportunities."
    },
    {
      id: "faq-6",
      question: "Do you offer payment plans or financing options?",
      answer: "Yes, we offer flexible payment options including installment plans, corporate invoicing, and financing options for qualifying candidates. We also provide early bird discounts and group rates to make our training more accessible."
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get answers to common questions about our training programs, 
            certifications, and enrollment process.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem 
                key={faq.id} 
                value={faq.id}
                className="border border-border/40 rounded-2xl px-6 bg-background shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-accent hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? We&apos;re here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
            >
              Contact Our Team
            </a>
            <a 
              href="/faq" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border/40 text-foreground font-semibold hover:bg-muted/50 transition-colors"
            >
              View All FAQs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQs;

