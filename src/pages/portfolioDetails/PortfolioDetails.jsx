import React, { useEffect } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaCalendarAlt,
  FaLaptopCode,
} from "react-icons/fa";

import busnissImg from "../../assets/portfolio/busniss.webp";
import ecommerceImg from "../../assets/portfolio/e-commerce.webp";
import medicalImg from "../../assets/portfolio/midical.webp";
import homeImg from "../../assets/portfolio/home.webp";

const projects = [
  {
    slug: "business-analytics-platform",
    title: "Business Analytics Platform",
    category: "Web Application",
    image: busnissImg,
    description:
      "A professional analytics platform designed to help businesses monitor sales, revenue and key performance indicators from one centralized dashboard.",
    client: "Enterprise Business",
    duration: "4 Months",
    budget: "$2,500+",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    challenge:
      "The business was using multiple spreadsheets and disconnected reports to monitor its performance. Management needed a centralized and easier way to understand important business data.",
    solution:
      "We designed and developed a responsive analytics dashboard with structured data views, charts, KPI cards and role-based access.",
    result:
      "The company gained a centralized reporting workflow and a much faster way to review important business information.",
    features: [
      "Interactive dashboard",
      "Business KPI reports",
      "Revenue analytics",
      "User management",
      "Responsive interface",
      "Data visualization",
    ],
  },

  {
    slug: "ecommerce-management-platform",
    title: "E-Commerce Management Platform",
    category: "E-Commerce",
    image: ecommerceImg,
    description:
      "A complete e-commerce platform for managing products, customers, orders and online sales.",
    client: "Retail Company",
    duration: "5 Months",
    budget: "$3,500+",
    technologies: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    challenge:
      "The company needed to move from manual order processing to a centralized online commerce system.",
    solution:
      "We created a responsive store and management dashboard with product management, order processing and customer management.",
    result:
      "The company received a structured online sales workflow that simplified daily operations.",
    features: [
      "Product management",
      "Order management",
      "Customer accounts",
      "Admin dashboard",
      "Payment integration",
      "Sales reports",
    ],
  },

  {
    slug: "healthcare-management-system",
    title: "Healthcare Management System",
    category: "Business Software",
    image: medicalImg,
    description:
      "A centralized healthcare management platform for organizing patients, appointments, billing and records.",
    client: "Healthcare Organization",
    duration: "6 Months",
    budget: "$4,000+",
    technologies: ["React", "Laravel", "MySQL", "AWS"],
    challenge:
      "The organization needed to reduce manual paperwork and organize its daily administrative operations.",
    solution:
      "We developed a secure management platform with patient records, appointments, billing and administrative tools.",
    result:
      "Daily administrative work became more organized and staff gained a single platform for managing operations.",
    features: [
      "Patient management",
      "Appointment scheduling",
      "Billing management",
      "Staff management",
      "Reports",
      "Responsive dashboard",
    ],
  },

  {
    slug: "real-estate-management-platform",
    title: "Real Estate Management Platform",
    category: "Web Application",
    image: homeImg,
    description:
      "A modern real estate platform for managing properties, agents and customer inquiries.",
    client: "Real Estate Company",
    duration: "4 Months",
    budget: "$2,800+",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    challenge:
      "The company wanted to organize property listings and make it easier for customers to find available properties.",
    solution:
      "We developed a responsive platform with property listings, filters, agent profiles and inquiry management.",
    result:
      "The company received a more professional online presence and a centralized property workflow.",
    features: [
      "Property listings",
      "Advanced search",
      "Property filters",
      "Agent profiles",
      "Inquiry management",
      "Responsive design",
    ],
  },
];

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [slug]);

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-[72px] bg-white dark:bg-gray-950">
          <div className="max-w-3xl px-6 py-24 mx-auto text-center project-fade-up">
            <div className="flex items-center justify-center w-16 h-16 mx-auto text-blue-600 bg-blue-50 rounded-2xl dark:bg-blue-950/40">
              <FaLaptopCode size={24} />
            </div>
            <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
              Project Not Found
            </h1>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              The project you are looking for does not exist.
            </p>
            <NavLink
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 mt-6 text-sm font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg"
            >
              <FaArrowLeft size={12} />
              Back to Portfolio
            </NavLink>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-[72px] bg-white dark:bg-gray-950 transition-colors duration-500">
        <section className="px-6 py-12 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <button
              onClick={() => navigate("/portfolio")}
              className="project-fade-up flex items-center gap-2 mb-8 text-sm font-medium text-gray-600 transition-all duration-300 dark:text-gray-400 hover:text-blue-600 hover:-translate-x-1"
            >
              <FaArrowLeft size={12} />
              Back to Portfolio
            </button>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
              <div className="project-fade-left project-delay-2 overflow-hidden bg-gray-100 rounded-2xl dark:bg-gray-900 shadow-sm hover:shadow-2xl transition-shadow duration-500">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="eager"
                    className="object-cover w-full aspect-[16/10] transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-t from-black/40 via-transparent to-transparent hover:opacity-100" />
                  <div className="absolute top-5 left-5">
                    <span className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg bg-black/60 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="project-fade-right project-delay-3">
                <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 rounded-md bg-blue-50 dark:bg-blue-950/50">
                  {project.category}
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 gap-3 mt-7 sm:grid-cols-3">
                  <div className="project-fade-up project-delay-4 p-4 transition-all duration-500 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800">
                    <div className="flex items-center justify-center w-9 h-9 text-blue-600 bg-blue-50 rounded-lg dark:bg-blue-950/40">
                      <FaLaptopCode size={14} />
                    </div>
                    <p className="mt-3 text-xs text-gray-500">Client</p>
                    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                      {project.client}
                    </p>
                  </div>

                  <div className="project-fade-up project-delay-5 p-4 transition-all duration-500 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800">
                    <div className="flex items-center justify-center w-9 h-9 text-blue-600 bg-blue-50 rounded-lg dark:bg-blue-950/40">
                      <FaCalendarAlt size={14} />
                    </div>
                    <p className="mt-3 text-xs text-gray-500">Duration</p>
                    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                      {project.duration}
                    </p>
                  </div>

                  <div className="project-fade-up project-delay-6 p-4 transition-all duration-500 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800">
                    <div className="flex items-center justify-center w-9 h-9 text-blue-600 bg-blue-50 rounded-lg dark:bg-blue-950/40">
                      <FaArrowRight size={14} />
                    </div>
                    <p className="mt-3 text-xs text-gray-500">Budget</p>
                    <p className="mt-1 text-sm font-semibold text-blue-600">
                      {project.budget}
                    </p>
                  </div>
                </div>

                <div className="project-fade-up project-delay-5 mt-7">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((technology, index) => (
                      <span
                        key={technology}
                        style={{
                          animationDelay: `${0.4 + index * 0.1}s`,
                        }}
                        className="project-fade-up px-3 py-1.5 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg dark:bg-gray-900 dark:text-gray-300 dark:border-gray-800 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-fade-up project-delay-7 flex flex-wrap gap-3 mt-8">
                  <NavLink
                    to="/contact"
                    className="group flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 hover:-translate-y-1 hover:shadow-xl"
                  >
                    Start Similar Project
                    <FaArrowRight
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </NavLink>
                  <NavLink
                    to="/portfolio"
                    className="flex items-center gap-2 px-5 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 border border-gray-200 rounded-lg dark:text-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 hover:-translate-y-1 hover:shadow-md"
                  >
                    All Projects
                  </NavLink>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-14 lg:grid-cols-3">
              <div className="project-fade-up project-delay-2 p-6 transition-all duration-500 border border-gray-200 rounded-2xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800">
                <span className="text-xs font-bold tracking-wide text-blue-600 uppercase">
                  01 — Challenge
                </span>
                <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                  The Challenge
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {project.challenge}
                </p>
              </div>

              <div className="project-fade-up project-delay-4 p-6 transition-all duration-500 border border-gray-200 rounded-2xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800">
                <span className="text-xs font-bold tracking-wide text-blue-600 uppercase">
                  02 — Solution
                </span>
                <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                  Our Solution
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {project.solution}
                </p>
              </div>

              <div className="project-fade-up project-delay-6 p-6 transition-all duration-500 border border-gray-200 rounded-2xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800">
                <span className="text-xs font-bold tracking-wide text-blue-600 uppercase">
                  03 — Result
                </span>
                <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                  The Result
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {project.result}
                </p>
              </div>
            </div>

            <div className="max-w-4xl mt-14 project-fade-up project-delay-3">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Key Features
              </h2>
              <div className="grid grid-cols-1 gap-3 mt-5 sm:grid-cols-2">
                {project.features.map((feature, index) => (
                  <div
                    key={feature}
                    style={{
                      animationDelay: `${0.2 + index * 0.1}s`,
                    }}
                    className="project-fade-up flex items-center gap-3 p-4 transition-all duration-500 border border-gray-200 rounded-xl dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-center flex-shrink-0 w-7 h-7 text-blue-600 bg-blue-50 rounded-full dark:bg-blue-950/50">
                      <FaCheck className="text-xs" />
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="project-fade-up project-delay-4 p-8 mt-14 text-center border border-gray-200 bg-gray-50 rounded-2xl dark:bg-gray-900 dark:border-gray-800 transition-all duration-500 hover:shadow-xl lg:p-10">
              <div className="flex items-center justify-center w-12 h-12 mx-auto text-blue-600 bg-blue-100 rounded-xl dark:bg-blue-950/50">
                <FaLaptopCode size={20} />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-gray-900 dark:text-white">
                Looking for a similar solution?
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Tell us about your business and what you want to build.
              </p>
              <NavLink
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 mt-5 text-sm font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 hover:-translate-y-1 hover:shadow-xl"
              >
                Contact Us
                <FaArrowRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </NavLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProjectDetail;