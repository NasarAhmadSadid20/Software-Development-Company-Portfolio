import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {FaCode,FaMobileAlt,FaPalette,FaCogs,FaRobot,FaArrowRight,FaCheck,} from "react-icons/fa";

import Homephoto from "../../assets/Hero/HomePhoto.webp";
import Ecommrce from "../../assets/Hero/e-commerce.webp";
import webapilcation from "../../assets/Hero/webapplication.webp"
import education from "../../assets/Hero/education.webp"

const Hero = () => {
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
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      description:
        "Fast, responsive websites and web applications built around your business goals.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile App Development",
      description:
        "Modern mobile applications designed for Android and iOS users.",
    },
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      description:
        "Clean and intuitive interfaces that make your product easier to use.",
    },
    {
      icon: <FaCogs />,
      title: "Custom Software",
      description:
        "Business software designed to simplify your processes and workflows.",
    },
    {
      icon: <FaRobot />,
      title: "AI & Automation",
      description:
        "Smart automation solutions that reduce repetitive work and improve efficiency.",
    },
  ];

  const projects = [
    {
      image: webapilcation,  
      title: "Business Management Platform",
      category: "Web Application",
    },
    {
      image: Ecommrce,  
      title: "E-Commerce Website",
      category: "Web Development",
    },
    {
      image: education,  
      title: "Education Platform",
      category: "Custom Software",
    },
  ];

  return (
    <main className="bg-white dark:bg-gray-950 transition-colors duration-500">
      {/* HERO */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div
          ref={addToRefs}
          className="grid items-center px-6 mx-auto gap-14 max-w-[95%] lg:grid-cols-2 lg:px-8 scroll-fade-up"
        >
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-700 rounded-full bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400">
              <span className="w-2 h-2 bg-blue-600 rounded-full" />
              Digital Solutions for Growing Businesses
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white mt-7 sm:text-5xl lg:text-6xl">
              We build digital products that
              <span className="text-blue-600"> help businesses grow.</span>
            </h1>

            <p className="max-w-xl mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              TechLearn helps businesses turn ideas into reliable digital
              products — from professional websites and web applications to
              mobile apps and custom software.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <NavLink
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-700"
              >
                Start a Project
                <FaArrowRight size={13} />
              </NavLink>

              <NavLink
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold text-gray-700 dark:text-gray-200 transition border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900"
              >
                Explore Services
              </NavLink>
            </div>

            {/* Small trust points */}
            <div className="flex flex-wrap mt-8 gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <FaCheck className="text-blue-600" />
                Responsive Design
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <FaCheck className="text-blue-600" />
                Modern Technology
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <FaCheck className="text-blue-600" />
                Ongoing Support
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] -z-10" />

            <img
              src={Homephoto}
              alt="TechLearn digital solutions"
              className="w-full h-auto rounded-[1.5rem]"
            />

            <div className="absolute hidden p-5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 sm:block -bottom-6 -left-6 rounded-2xl">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Our focus
              </p>

              <p className="mt-1 font-bold text-gray-900 dark:text-white">
                Simple. Reliable. Scalable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div
          ref={addToRefs}
          className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              What We Do
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
              Technology solutions built around your needs.
            </h2>

            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
              From a simple business website to a complete software platform,
              we help you choose and build the right digital solution.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 mt-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <NavLink
                to="/services"
                key={service.title}
                className="transition bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-7 rounded-2xl hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-center w-12 h-12 text-xl text-blue-600 bg-blue-50 dark:bg-blue-500/10 rounded-xl">
                  {service.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>

                <div className="flex items-center gap-2 mt-5 text-sm font-semibold text-blue-600">
                  Learn more
                  <FaArrowRight size={11} />
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20">
        <div
          ref={addToRefs}
          className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
        >
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                Why TechLearn
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                We focus on solving the problem, not just writing code.
              </h2>

              <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
                Every project starts with understanding your goals, users, and
                business requirements. We then design and develop a solution
                that is practical, maintainable, and ready to grow with your
                business.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Clear communication throughout the project",
                  "Responsive and user-friendly interfaces",
                  "Clean and maintainable development",
                  "Solutions designed around your actual requirements",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="flex items-center justify-center flex-shrink-0 w-6 h-6 mt-1 text-xs text-blue-600 bg-blue-100 dark:bg-blue-500/10 rounded-full">
                      <FaCheck />
                    </div>

                    <p className="text-gray-700 dark:text-gray-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-3xl">
              <div className="grid grid-cols-2 gap-5">
                <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl">
                  <p className="text-3xl font-bold text-blue-600">01</p>
                  <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                    Understand
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Your goals and requirements
                  </p>
                </div>

                <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl">
                  <p className="text-3xl font-bold text-blue-600">02</p>
                  <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                    Design
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    A clear user experience
                  </p>
                </div>

                <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl">
                  <p className="text-3xl font-bold text-blue-600">03</p>
                  <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                    Develop
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Reliable digital products
                  </p>
                </div>

                <div className="p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl">
                  <p className="text-3xl font-bold text-blue-600">04</p>
                  <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                    Support
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    After launch and beyond
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div
          ref={addToRefs}
          className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                Selected Work
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                Projects we have built.
              </h2>
            </div>

            <NavLink
              to="/portfolio"
              className="inline-flex items-center gap-2 font-semibold text-blue-600"
            >
              View all projects
              <FaArrowRight size={12} />
            </NavLink>
          </div>

          <div className="grid gap-6 mt-10 md:grid-cols-3">
            {projects.map((project) => (
              <NavLink
                to="/portfolio"
                key={project.title}
                className="overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl group"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="object-cover w-full h-full transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="text-sm font-medium text-blue-600">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>

                  <span className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
                    View project
                    <FaArrowRight size={11} />
                  </span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div
          ref={addToRefs}
          className="px-6 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
        >
          <div className="px-6 text-center bg-gray-800 dark:bg-gray-900 py-14 rounded-3xl sm:px-12">
            <h2 className="text-3xl font-bold text-white lg:text-4xl">
              Have an idea for a digital product?
            </h2>

            <p className="max-w-2xl mx-auto mt-4 text-blue-100">
              Tell us what you are trying to build. We can help you turn your
              idea into a practical digital solution.
            </p>

            <NavLink
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 mt-7 font-semibold text-blue-600 bg-white rounded-xl hover:bg-gray-100"
            >
              Let's Talk
              <FaArrowRight size={12} />
            </NavLink>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;