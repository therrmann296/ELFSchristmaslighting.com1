import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQSectionProps {
  className?: string;
}

export default function FAQSection({ className = "" }: FAQSectionProps) {
  const faqs = [
    {
      question: "Do you have limited spots",
      answer: "We do have a set number of spots at the start of the season, if we fill up your house will be added to our wait list and we will try our best to accomadate all houses on our waitlist but can't provide a guarantee that it can be done this year, so book early!"
    },
    {
      question: "what is the typical price of your service",
      answer: "The average ticket price is between $1500 - $2000 which allows us to spend the time and money on making a truly magical display. Price does range between $1000 to above $5000 and primarily depends on amount of lights, garland/wreaths, labor, and roof pitch."
    },
    {
      question: "How quickly can you install my lights?",
      answer: "Most residential installations take 2-4 hours to complete. We schedule installations based on your availability and weather conditions, typically within 1-2 weeks of your consultation during peak season."
    },
    {
      question: "What's included in the price?",
      answer: "Your quote includes professional design consultation, all premium LED lights, installation labor, seasonal maintenance, takedown service, and secure storage until next season. No hidden fees!"
    },
    {
      question: "Do you service my area?",
      answer: "We proudly serve Seattle, Bellevue, Kirkland, Redmond, Issaquah, Woodinville, Mercer Island, Medina, North Bend, Auburn, New Castle, and surrounding areas throughout the greater Seattle Metro region."
    },
    {
      question: "What if lights burn out during the season?",
      answer: "We guarantee your lights will work perfectly all season long! If any bulbs burn out or sections stop working, we'll come fix them free of charge. That's our promise to you."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Absolutely! E.L.F. Christmas Lighting is fully licensed and insured. Our team members are trained professionals who prioritize safety in every installation."
    },
    {
      question: "Can I keep the same design next year?",
      answer: "Yes! We store your custom design and can recreate the exact same magical display next year. Many customers love keeping their signature look, while others enjoy trying something new each season."
    }
  ];

  return (
    <section id="faq" className={`pt-16 pb-8 bg-[#2a1810] text-white ${className}`}>
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-white/80 text-lg">
            Everything you need to know about our service
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-[#3a241a] border border-[#4a342a] rounded-lg overflow-hidden"
              data-testid={`accordion-item-${index}`}
            >
              <AccordionTrigger 
                className="px-6 py-4 text-left text-white font-medium hover:no-underline hover:bg-[#433328] text-base md:text-lg"
                data-testid={`accordion-trigger-${index}`}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent 
                className="px-6 pb-4 text-white/90 leading-relaxed"
                data-testid={`accordion-content-${index}`}
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}