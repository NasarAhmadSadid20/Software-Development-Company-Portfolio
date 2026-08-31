import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { FaArrowRight } from "react-icons/fa";

import busnissImg from "../../assets/portfolio/busniss.webp";
import ecommerceImg from "../../assets/portfolio/e-commerce.webp";
import medicalImg from "../../assets/portfolio/midical.webp";
import homeImg from "../../assets/portfolio/home.webp";
import groupImg from "../../assets/portfolio/group.webp";
import fabricImg from "../../assets/portfolio/fabric.webp";
import teamImg from "../../assets/portfolio/team.webp";
import mobliappImg from "../../assets/portfolio/mobliapp.webp";
import cloudImg from "../../assets/portfolio/cloud.avif";

const projects = [
  {
    id: 1,
    slug: "business-analytics-platform",
    image: busnissImg,
    title: "Business Analytics Platform",
    description:
      "A professional analytics dashboard for monitoring revenue, sales performance and business KPIs.",
    category: "Web",
    price: "$2,500+",
    technologies: ["React", "Node.js", "PostgreSQL"],
    client: "Enterprise Business",
  },

  {
    id: 2,
    slug: "ecommerce-management-platform",
    image: ecommerceImg,
    title: "E-Commerce Management Platform",
    description:
      "Complete online commerce solution with product management, orders and customer management.",
    category: "E-Commerce",
    price: "$3,500+",
    technologies: ["React", "Laravel", "MySQL"],
    client: "Retail Company",
  },

  {
    id: 3,
    slug: "healthcare-management-system",
    image: medicalImg,
    title: "Healthcare Management System",
    description:
      "A centralized system for managing patients, appointments, billing and medical records.",
    category: "Web",
    price: "$4,000+",
    technologies: ["React", "Laravel", "MySQL"],
    client: "Healthcare Organization",
  },

  {
    id: 4,
    slug: "real-estate-management-platform",
    image: homeImg,
    title: "Real Estate Management Platform",
    description:
      "Property management platform with listings, search, agents and customer inquiries.",
    category: "Web",
    price: "$2,800+",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    client: "Real Estate Company",
  },

  {
    id: 5,
    slug: "education-management-platform",
    image: groupImg,
    title: "Education Management Platform",
    description:
      "Digital platform for managing students, courses, instructors, payments and learning content.",
    category: "Education",
    price: "$3,000+",
    technologies: ["React", "Django", "PostgreSQL"],
    client: "Education Center",
  },

  {
    id: 6,
    slug: "logistics-management-system",
    image: fabricImg,
    title: "Logistics Management System",
    description:
      "Business software for managing deliveries, orders, drivers and operational reports.",
    category: "Web",
    price: "$3,200+",
    technologies: ["React", "Node.js", "PostgreSQL"],
    client: "Logistics Company",
  },

  {
    id: 7,
    slug: "customer-support-platform",
    image: teamImg,
    title: "Customer Support Platform",
    description:
      "Centralized customer support platform for managing tickets, agents and customer conversations.",
    category: "Web",
    price: "$2,200+",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    client: "SaaS Company",
  },

  {
    id: 8,
    slug: "business-mobile-application",
    image: mobliappImg,
    title: "Business Mobile Application",
    description:
      "Cross-platform mobile application for customers to access services and manage their accounts.",
    category: "Mobile",
    price: "$2,000+",
    technologies: ["Flutter", "Firebase", "Node.js"],
    client: "Service Business",
  },

  {
    id: 9,
    slug: "cloud-monitoring-dashboard",
    image: cloudImg,
    title: "Cloud Monitoring Dashboard",
    description:
      "Infrastructure monitoring dashboard for tracking servers, applications and system performance.",
    category: "Cloud",
    price: "$3,500+",
    technologies: ["React", "AWS", "Docker"],
    client: "Technology Company",
  },
];

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [animationKey, setAnimationKey] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const categories = [
    "All",
    "Web",
    "E-Commerce",
    "Mobile",
    "Education",
    "Cloud",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  const handleFilter = (category) => {
    setFilter(category);
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <>
      <Navbar />

      <main className="pt-[72px] bg-white dark:bg-gray-950 transition-colors duration-500">
        <section className="border-b border-gray-100 dark:border-gray-800">
          <div className="px-6 py-16 mx-auto max-w-7xl lg:px-8 lg:py-20">
            <div className="max-w-3xl portfolio-header-animation">
              <span className="inline-block text-sm font-semibold tracking-wide text-blue-600 uppercase portfolio-fade-up">
                Our Portfolio
              </span>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-5xl portfolio-fade-up portfolio-delay-1">
                Selected work & digital products
              </h1>

              <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400 lg:text-lg portfolio-fade-up portfolio-delay-2">
                Explore examples of websites, business platforms and software
                solutions designed to solve practical business problems.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-14 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap gap-2 mb-10 portfolio-fade-up">
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => handleFilter(category)}
                  style={{
                    animationDelay: `${index * 60}ms`,
                  }}
                  className={`
                    portfolio-filter-button
                    px-4 py-2
                    text-sm
                    font-medium
                    rounded-lg
                    transition-all
                    duration-300
                    ${
                      filter === category
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    }
                  `}
                >
                  {category}
                </button>
              ))}
            </div>

            <div
              key={animationKey}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  onClick={() => navigate(`/portfolio/${project.slug}`)}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                  className="overflow-hidden transition-all duration-500 bg-white border border-gray-200 cursor-pointer  portfolio-card group dark:bg-gray-900 dark:border-gray-800 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-900"
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-700 ease-out  group-hover:scale-110"
                    />

                    <div className="absolute inset-0 transition-opacity duration-500 opacity-0  bg-gradient-to-t from-black/50 via-transparent to-transparent group-hover:opacity-100" />

                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 text-xs font-semibold text-white transition-all duration-300 rounded-md  bg-black/60 backdrop-blur-sm group-hover:bg-blue-600">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h2 className="text-lg font-bold text-gray-900 transition-colors duration-300  dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {project.title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-600  dark:text-gray-400 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((technology, techIndex) => (
                        <span
                          key={technology}
                          style={{
                            transitionDelay: `${techIndex * 40}ms`,
                          }}
                          className="
                              px-2.5
                              py-1
                              text-xs
                              text-gray-600
                              bg-gray-50
                              border
                              border-gray-100
                              rounded-md
                              dark:bg-gray-800
                              dark:border-gray-700
                              dark:text-gray-300
                              transition-all
                              duration-300
                              group-hover:border-blue-200
                              dark:group-hover:border-blue-800
                            "
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100  dark:border-gray-800">
                      <span className="font-semibold text-blue-600  dark:text-blue-400">
                        {project.price}
                      </span>

                      <span className="flex items-center gap-2 text-sm font-medium text-gray-600 transition-all duration-300  dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:gap-3">
                        View Project
                        <FaArrowRight
                          size={11}
                          className="transition-transform duration-300  group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="py-20 text-center portfolio-fade-up">
                <p className="text-gray-500 dark:text-gray-400">
                  No projects found.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-between gap-6 p-8 transition-all duration-500 border border-gray-200  portfolio-cta rounded-2xl md:flex-row dark:border-gray-800 hover:-translate-y-1 hover:shadow-xl">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Have a project in mind?
                </h2>

                <p className="mt-1 text-gray-600 dark:text-gray-400">
                  Let's discuss how we can build it together.
                </p>
              </div>

              <NavLink
                to="/contact"
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg  group hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-600/30"
              >
                Start a Project
                <FaArrowRight
                  size={12}
                  className="transition-transform duration-300  group-hover:translate-x-1"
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

export default Portfolio;