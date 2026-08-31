import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const sectionRefs = useRef([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const elements = sectionRefs.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-up");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    elements.forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      elements.forEach((element) => {
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const addRef = (element) => {
    if (element && !sectionRefs.current.includes(element)) {
      sectionRefs.current.push(element);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <>
      <Navbar />

      <main className="pt-[72px] bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Header */}
        <section className="border-b border-gray-100 dark:border-gray-800">
          <div className="px-6 py-16 mx-auto max-w-7xl lg:px-8">
            <div ref={addRef} className="max-w-3xl">
              <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                Contact Us
              </span>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-5xl">
                Let's talk about your project.
              </h1>

              <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400 lg:text-lg">
                Have an idea, a business problem or an existing product that
                needs improvement? Send us a message and tell us what you need.
              </p>
            </div>
          </div>
        </section>

        {/* Main Contact */}
        <section className="px-6 py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-10 mx-auto max-w-7xl lg:grid-cols-3">
            {/* Contact Info */}
            <div ref={addRef} className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Get in touch
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                Tell us about your project and we will get back to you with the
                next steps.
              </p>

              <div className="space-y-4 mt-7">
                <div className="flex gap-4 p-4 transition-all duration-300 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 text-blue-600 rounded-lg bg-blue-50 dark:bg-blue-950/50">
                    <FaEnvelope />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Email</p>

                    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                      sadidnasarahmad20@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 transition-all duration-300 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 text-blue-600 rounded-lg bg-blue-50 dark:bg-blue-950/50">
                    <FaPhone />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Phone</p>

                    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                      +93 728 691 109
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 transition-all duration-300 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 text-blue-600 rounded-lg bg-blue-50 dark:bg-blue-950/50">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Location</p>

                    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                      Afghanistan
                    </p>
                  </div>
                </div>
              </div>

              {/* Small note */}
              <div className="p-5 mt-6 border border-gray-200 bg-gray-50 rounded-xl dark:bg-gray-900 dark:border-gray-800">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  What happens next?
                </h3>

                <div className="mt-4 space-y-3">
                  <div className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaCheckCircle className="flex-shrink-0 mt-0.5 text-blue-600" />
                    We review your requirements.
                  </div>

                  <div className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaCheckCircle className="flex-shrink-0 mt-0.5 text-blue-600" />
                    We discuss the best approach.
                  </div>

                  <div className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaCheckCircle className="flex-shrink-0 mt-0.5 text-blue-600" />
                    We prepare the project plan.
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div ref={addRef} className="lg:col-span-2">
              <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-8">
                <div className="mb-7">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Tell us about your project
                  </h2>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Fill out the form below with some basic information.
                  </p>
                </div>

                {submitted && (
                  <div className="flex items-center gap-3 p-4 mb-6 text-sm text-green-700 border border-green-200 rounded-lg bg-green-50 dark:bg-green-950/30 dark:border-green-900 dark:text-green-400">
                    <FaCheckCircle />
                    Your message has been submitted successfully.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Your Name
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 text-sm text-gray-900 transition-all duration-300 bg-white border border-gray-200 rounded-lg outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address
                      </label>

                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 text-sm text-gray-900 transition-all duration-300 bg-white border border-gray-200 rounded-lg outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Company
                      </label>

                      <input
                        type="text"
                        placeholder="Your company"
                        className="w-full px-4 py-3 text-sm text-gray-900 transition-all duration-300 bg-white border border-gray-200 rounded-lg outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Service
                      </label>

                      <select
                        required
                        className="w-full px-4 py-3 text-sm text-gray-900 transition-all duration-300 bg-white border border-gray-200 rounded-lg outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                      >
                        <option value="">Select a service</option>
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>Custom Software</option>
                        <option>AI & Automation</option>
                        <option>UI/UX Design</option>
                        <option>Maintenance & Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Estimated Budget
                    </label>

                    <select className="w-full px-4 py-3 text-sm text-gray-900 transition-all duration-300 bg-white border border-gray-200 rounded-lg outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950">
                      <option value="">Select budget range</option>
                      <option>$500 - $1,000</option>
                      <option>$1,000 - $2,500</option>
                      <option>$2,500 - $5,000</option>
                      <option>$5,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Project Details
                    </label>

                    <textarea
                      required
                      rows="6"
                      placeholder="Tell us about your project, requirements and goals..."
                      className="w-full px-4 py-3 text-sm text-gray-900 transition-all duration-300 bg-white border border-gray-200 rounded-lg outline-none resize-none dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center w-full gap-2 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 hover:-translate-y-0.5"
                  >
                    Send Project Request
                    <FaArrowRight size={12} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom */}
        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div
              ref={addRef}
              className="p-8 text-center border border-gray-200 rounded-2xl dark:border-gray-800"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Not sure where to start?
              </h2>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                You can also explore our services and previous projects first.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mt-5">
                <NavLink
                  to="/services"
                  className="px-5 py-2.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg dark:text-gray-200 dark:border-gray-700 transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-900"
                >
                  Explore Services
                </NavLink>

                <NavLink
                  to="/portfolio"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg transition-all duration-300 hover:bg-blue-700"
                >
                  View Portfolio
                </NavLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
