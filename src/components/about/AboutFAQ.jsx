import React, { useState } from 'react';

const faqs = [
    {
        question: 'What industries do you primarily serve?',
        answer: 'We serve a wide range of enterprise sectors including Commercial Real Estate, Manufacturing & Industrial, Healthcare, Data Centers, Banking & Finance, Transport & Logistics, Hospitality, and Government Institutions.',
    },
    {
        question: 'Are your systems compliant with Indian safety standards?',
        answer: 'Yes, all our design and installations strictly adhere to National Building Code (NBC), NFPA standards, and local regulatory requirements for each state in India.',
    },
    {
        question: 'Do you provide annual maintenance contracts?',
        answer: 'Absolutely. We offer comprehensive and non-comprehensive AMCs to ensure your systems remain operational and compliant throughout their lifecycle.',
    },
    {
        question: 'What is your typical project timeline?',
        answer: 'Timelines vary based on project scale. Small-scale installations take 2-4 weeks, while large-scale infrastructure projects can span several months from design to commissioning.',
    },
    {
        question: 'Can you integrate with existing building systems?',
        answer: 'Yes, our engineering team specialize in smart infrastructure integration, allowing new safety and security systems to communicate seamlessly with existing building management systems.',
    },
    {
        question: 'Do you provide training for facility staff?',
        answer: 'Yes, as part of our testing and commissioning process, we provide comprehensive hands-on training for your facility management and security teams on how to operate and maintain the systems.',
    },
];

const AboutFAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-teal-500 font-semibold tracking-widest uppercase text-xs block mb-3">
                        Common Questions
                    </span>
                    <h2 className="font-heading font-bold text-4xl text-[#0B1C2E]">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* FAQ List */}
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300">
                            <button
                                onClick={() => toggleAccordion(i)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className={`font-semibold text-lg ${activeIndex === i ? 'text-teal-600' : 'text-gray-900'}`}>
                                    {faq.question}
                                </span>
                                <i className={`fa-solid fa-chevron-down text-teal-500 transition-transform duration-300 ${activeIndex === i ? 'rotate-180' : ''}`}></i>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutFAQ;
