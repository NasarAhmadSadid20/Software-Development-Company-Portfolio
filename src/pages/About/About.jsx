import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

import {
  FaArrowRight,
  FaCheck,
  FaLightbulb,
  FaUsers,
  FaCode,
  FaHandshake,
  FaShieldAlt,
  FaChartLine,
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import aboutphoto from "../../assets/about/about.webp"

const About = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  const values = [
    {
      icon: <FaLightbulb />,
      title: "Practical Innovation",
      text: "We use modern technology when it creates real value for the business.",
    },
    {
      icon: <FaCode />,
      title: "Quality Development",
      text: "We focus on clean, maintainable, and reliable software.",
    },
    {
      icon: <FaUsers />,
      title: "User Focused",
      text: "We design products around the people who will actually use them.",
    },
    {
      icon: <FaHandshake />,
      title: "Long-Term Partnership",
      text: "We aim to become a reliable technology partner, not just a vendor.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Security Mindset",
      text: "Security and reliability are considered throughout development.",
    },
    {
      icon: <FaChartLine />,
      title: "Business Results",
      text: "Our work should solve a business problem and create measurable value.",
    },
  ];

  const testimonials = [
    {
      name: "David Wilson",
      role: "Business Owner",
      text: "The team understood our requirements quickly and delivered a clean and professional website.",
    },
    {
      name: "James Anderson",
      role: "Startup Founder",
      text: "The development process was organized and transparent. The final product was exactly what we needed.",
    },
    {
      name: "Michael Brown",
      role: "Company Manager",
      text: "Professional service from planning to delivery. The system made our daily work much easier.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-[72px] bg-white transition-colors duration-500 dark:bg-gray-950">
        {/* HERO */}
        <section className="py-20 transition-colors duration-500 bg-gray-50 dark:bg-gray-900 lg:py-28">
          <div
            ref={addToRefs}
            className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
          >
            <div className="max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                About TechLearn
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 dark:text-white lg:text-6xl">
                A technology partner focused on building useful digital
                products.
              </h1>

              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
                TechLearn is a software development team helping businesses
                transform ideas, manual processes, and business requirements
                into modern digital solutions.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <NavLink
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-xl hover:bg-blue-700 hover:-translate-y-1"
                >
                  Explore Our Services
                  <FaArrowRight size={12} />
                </NavLink>

                <NavLink
                  to="/contact"
                  className="px-7 py-3.5 font-semibold text-gray-700 transition-all duration-300 border border-gray-200 rounded-xl dark:text-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800"
                >
                  Talk to Us
                </NavLink>
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="py-20 transition-colors duration-500 bg-white dark:bg-gray-950">
          <div
            ref={addToRefs}
            className="grid items-center px-6 mx-auto gap-14 max-w-[95%] lg:grid-cols-2 lg:px-8 scroll-fade-up"
          >
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                Who We Are
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                We turn business requirements into digital solutions.
              </h2>

              <p className="mt-6 leading-8 text-gray-600 dark:text-gray-400">
                Businesses often know what they want to achieve but do not
                always know which technology or product is the right answer.
                That is where we help.
              </p>

              <p className="mt-4 leading-8 text-gray-600 dark:text-gray-400">
                We work with clients to understand their goals, define the
                right solution, design the experience, and build software that
                is practical and easy to maintain.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Understand the business problem first",
                  "Choose technology based on actual requirements",
                  "Build simple and scalable solutions",
                  "Provide support after launch",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
                  >
                    <span className="flex items-center justify-center w-6 h-6 text-xs text-blue-600 bg-blue-100 rounded-full">
                      <FaCheck />
                    </span>

                    <span className="text-gray-700 dark:text-gray-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img src={aboutphoto}                alt="Technology team working together"
                loading="lazy"
                className="object-cover w-full h-[460px] rounded-3xl transition-transform duration-700 hover:scale-[1.02]"
              />

              <div className="absolute p-5 transition-transform duration-500 bg-white border border-gray-100 shadow-xl rounded-2xl dark:bg-gray-900 dark:border-gray-800 -bottom-5 -left-5 hover:-translate-y-2">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Our approach
                </p>

                <p className="mt-1 font-bold text-gray-900 dark:text-white">
                  Understand → Build → Improve
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="py-20 transition-colors duration-500 bg-gray-50 dark:bg-gray-900/60">
          <div
            ref={addToRefs}
            className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                What We Believe
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                Principles that guide our work.
              </h2>

              <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                Good software is not only about technology. It should be
                understandable, useful, reliable, and aligned with the business
                it serves.
              </p>
            </div>

            <div className="grid gap-5 mt-10 md:grid-cols-2 lg:grid-cols-3">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="p-6 transition-all duration-500 bg-white border border-gray-200 rounded-2xl dark:bg-gray-900 dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-center justify-center text-lg text-blue-600 transition-all duration-500 w-11 h-11 bg-blue-50 rounded-xl dark:bg-blue-950/40 hover:bg-blue-600 hover:text-white">
                    {item.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENT SATISFACTION */}
        <section className="py-20 transition-colors duration-500 bg-white dark:bg-gray-950">
          <div
            ref={addToRefs}
            className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
          >
            <div className="max-w-2xl mb-12">
              <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-blue-600 uppercase">
                <span className="w-6 h-0.5 bg-blue-600"></span>
                Client Satisfaction
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                Trusted by <span className="text-blue-600">our clients</span>
              </h2>

              <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                We believe successful software development is built on clear
                communication, quality work and long-term relationships.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((client) => (
                <div
                  key={client.name}
                  className="group p-6 transition-all duration-500 bg-white border border-gray-200 rounded-2xl dark:bg-gray-900 dark:border-gray-800 hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800"
                >
                  <FaQuoteLeft className="text-2xl text-blue-600/30 transition-colors duration-300 group-hover:text-blue-600" />

                  <div className="flex gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} className="text-sm text-yellow-400" />
                    ))}
                  </div>

                  <p className="mt-4 text-sm italic leading-7 text-gray-600 dark:text-gray-300">
                    “{client.text}”
                  </p>

                  <div className="flex items-center gap-4 pt-4 mt-5 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex-shrink-0">
                      {client.avatar ? (
                        <div className="w-14 h-14 overflow-hidden transition-all duration-300 rounded-full ring-2 ring-blue-100 dark:ring-blue-900 ring-offset-2 group-hover:ring-blue-400 dark:group-hover:ring-blue-600">
                          <img
                            src={client.avatar}
                            alt={client.name}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-center w-14 h-14 text-xl font-bold text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
                          {client.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                        {client.name}
                      </h3>

                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {client.role}
                      </p>

                      <div className="flex items-center gap-1 mt-1"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 mt-14 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="text-lg text-green-500">✓</span> 98%
                satisfaction rate
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="text-lg text-green-500">✓</span> 200+ happy
                clients
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="text-lg text-green-500">✓</span> 4.9 average
                rating
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20 transition-colors duration-500 bg-white dark:bg-gray-950">
          <div
            ref={addToRefs}
            className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
          >
            <div className="text-center">
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                How We Work
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                A clear process from idea to launch.
              </h2>
            </div>

            <div className="grid gap-6 mt-12 md:grid-cols-4">
              {[
                [
                  "01",
                  "Discover",
                  "We understand your goals, users, and requirements.",
                ],
                [
                  "02",
                  "Plan",
                  "We define the scope, technology, and project direction.",
                ],
                [
                  "03",
                  "Build",
                  "We design and develop the product in clear stages.",
                ],
                [
                  "04",
                  "Launch",
                  "We test, deploy, and continue improving the product.",
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="p-6 transition-all duration-500 border border-gray-200 rounded-2xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-lg"
                >
                  <span className="text-3xl font-bold text-blue-600">
                    {number}
                  </span>

                  <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 transition-colors duration-500 bg-white dark:bg-gray-950">
          <div
            ref={addToRefs}
            className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
          >
            <div className="p-10 text-center transition-all duration-500 bg-gray-900 rounded-3xl sm:p-14 hover:shadow-2xl">
              <h2 className="text-3xl font-bold text-white">
                Looking for the right technology partner?
              </h2>

              <p className="max-w-2xl mx-auto mt-4 text-gray-400">
                Tell us about your idea, project, or business challenge. We
                would be happy to discuss the right approach.
              </p>

              <NavLink
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 mt-7 font-semibold text-gray-900 transition-all duration-300 bg-white rounded-xl hover:bg-gray-100 hover:-translate-y-1"
              >
                Start a Conversation
                <FaArrowRight size={12} />
              </NavLink>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;