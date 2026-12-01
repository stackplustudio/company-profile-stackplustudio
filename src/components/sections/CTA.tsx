import InquiryForm from "@/components/ui/InquiryForm";

export default function CTA() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 mb-20">
      <div data-blue-section className="relative bg-primary rounded-[16px] overflow-hidden px-8 py-16 md:p-16 lg:p-20 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
        
        <div aria-hidden="true" className="absolute -bottom-6 left-0 right-0 hidden justify-center overflow-hidden pointer-events-none opacity-10 select-none lg:flex">
          <span className="text-[18vw] leading-none font-bold text-white whitespace-nowrap tracking-tighter">
            STACKPLUS
          </span>
        </div>

        <div className="relative z-10 max-w-xl w-full text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
            Ready to start <br />
            your next project?
          </h2>
          <p className="text-white text-base md:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed">
            Tell us what you are building and where you need support. We can discuss the scope, deliverables and next steps.
          </p>
        </div>

        <div className="relative z-10 w-full max-w-md lg:w-[360px] flex-shrink-0">
          <p className="text-white mb-4 font-medium text-center lg:text-left">Discuss your project</p>
          
          <InquiryForm id="cta-enquiry" subject="[Project enquiry] Website CTA" onBlue />
        </div>

      </div>
    </section>
  );
}
