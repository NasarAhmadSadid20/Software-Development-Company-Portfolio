import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import AmirPhoto from "../../assets/Services/Amir.webp";
import kamranPhoto from "../../assets/Services/Mohammad Kamran.webp";
import DavidWilson from "../../assets/Services/DavidWilson.webp"
import jamsAnderson from "../../assets/Services/Mohammad Kamran.webp"
import mical from "../../assets/Services/Khalid Ahmad.webp"

import {
  FaCode,
  FaMobileAlt,
  FaLaptopCode,
  FaRobot,
  FaPaintBrush,
  FaTools,
  FaArrowRight,
  FaDatabase,
  FaCloud,
  FaShieldAlt,
  FaChartLine,
  FaCogs,
  FaHeadset,
  FaStar,
  FaQuoteLeft,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";


const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ================= SERVICES =================

   const serviceImages = import.meta.glob(
  "../../assets/Services/*.{webp,png,jpg,jpeg}",
  {
    eager: true,
    import: "default",
  }
);

const getImage = (filename) => serviceImages[`../../assets/Services/${ filename }`];
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      description:
        "Professional and responsive websites designed for companies, startups and businesses that need a strong online presence.",
    },

    {
      icon: <FaMobileAlt />,
      title: "Mobile App Development",
      description:
        "Modern mobile applications with clean interfaces and reliable performance for businesses and digital products.",
      technologies: ["Flutter", "React Native", "Firebase"],
    },

    {
      icon: <FaLaptopCode />,
      title: "Custom Software",
      description:
        "Business software built around your workflow, helping you manage operations, users, data and daily tasks more efficiently.",
      technologies: ["React", "Node.js", "Laravel"],
    },

    {
      icon: <FaRobot />,
      title: "AI & Automation",
      description:
        "Useful AI and automation solutions that reduce repetitive work, improve productivity and connect your existing systems.",
      technologies: ["Python", "AI APIs", "Automation"],
    },

    {
      icon: <FaPaintBrush />,
      title: "UI/UX Design",
      description:
        "Clean, modern and user-friendly interfaces that make websites and applications easier to understand and use.",
      technologies: ["Figma", "UI Design", "Design Systems"],
    },

    {
      icon: <FaTools />,
      title: "Maintenance & Support",
      description:
        "Ongoing technical support to keep your website or software secure, updated, fast and reliable after launch.",
      technologies: ["Cloud", "Deployment", "Monitoring"],
    },
  ];

  // ================= TEAM =================

 
  
  const team = [
    {
      name: "Amir Rezaei",
      role: "Project Lead",
      image: AmirPhoto,
      expertise: ["React", "Node.js", "AWS"],
    },

    {
      name: "Mohammad Kamran",
      role: "Full-Stack Developer",
      image: kamranPhoto,
      expertise: ["React", "Laravel", "MySQL"],
    },

    {
      name: "Khalid Ahmad",
      role: "UI/UX Designer",
      image: getImage("Khalid Ahmad.webp"),
      expertise: ["Figma", "Adobe XD", "Prototyping"],
    },

    {
      name: "Ali Ahmad",
      role: "Frontend Developer",
      image: getImage("Ali Ahmad.webp"),
      expertise: ["React", "Next.js", "TypeScript"],
    },

    {
      name: "Hamid Ahmadi",
      role: "Backend Developer",
      image: getImage("Hamid Ahmadi.webp"),
      expertise: ["Node.js", "Python", "Docker"],
    },

    {
      name: "Omid Rahimi",
      role: "Mobile Developer",
      image: getImage("Omid Rahimi.webp"),
      expertise: ["React Native", "Flutter", "Firebase"],
    },

    {
      name: "Sarah Johnson",
      role: "UI/UX Designer",
      image: getImage("Sarah Johnson.webp"),
      expertise: ["Figma", "Prototyping", "Design Systems"],
    },

    {
      name: "David Wilson",
      role: "DevOps Engineer",
      image: getImage("DavidWilson.webp"),
      expertise: ["Docker", "Kubernetes", "CI/CD"],
    },
  ];

  // ================= TESTIMONIALS =================

  const testimonials = [
    {
      name: "David Wilson",
      role: "Business Owner",
      avatar: DavidWilson,
      text: "The team understood our requirements quickly and delivered a clean and professional website. Communication was excellent throughout the project.",
    },

    {
      name: "James Anderson",
      role: "Startup Founder",
      avatar: jamsAnderson,
      text: "We needed a modern web application for our business. The development process was organized, transparent and the final result was exactly what we needed.",
    },

    {
      name: "Michael Brown",
      role: "Company Manager",
      avatar:mical,
      text: "Professional service from planning to delivery. The system simplified several of our daily business processes.",
    },
  ];

  // ================= CAPABILITIES =================

  const capabilities = [
    {
      icon: <FaDatabase />,
      title: "Scalable Architecture",
      text: "We structure applications so they remain easy to maintain and ready to grow with your business.",
    },

    {
      icon: <FaShieldAlt />,
      title: "Security",
      text: "Security and reliability are considered throughout the development process.",
    },

    {
      icon: <FaCloud />,
      title: "Deployment Ready",
      text: "Projects are prepared using practical deployment approaches for reliable hosting.",
    },

    {
      icon: <FaChartLine />,
      title: "Performance",
      text: "We focus on fast loading, responsive interfaces and efficient application performance.",
    },

    {
      icon: <FaCogs />,
      title: "Easy to Maintain",
      text: "Clean code and reusable components make future changes easier.",
    },

    {
      icon: <FaHeadset />,
      title: "Ongoing Support",
      text: "We can continue improving your product with fixes, updates and new features.",
    },
  ];

  // ================= PROCESS =================

  const process = [
    {
      number: "01",
      title: "Discovery",
      text: "We understand your business, goals and requirements.",
    },

    {
      number: "02",
      title: "Planning",
      text: "We define the structure, features and technology needed.",
    },

    {
      number: "03",
      title: "Development",
      text: "Our team builds the product using modern technologies.",
    },

    {
      number: "04",
      title: "Launch",
      text: "We test, deploy and help you move your product into production.",
    },
  ];

  // ================= TEAM CAROUSEL =================

  const teamRef = useRef(null);

  const scrollTeam = (direction) => {
    if (!teamRef.current) return;

    const firstItem = teamRef.current.querySelector(".team-item");

    if (!firstItem) return;

    const gap = 20;
    const width = firstItem.offsetWidth + gap;

    teamRef.current.scrollBy({
      left: direction === "next" ? width : -width,
      behavior: "smooth",
    });
  };

  // ================= JSX =================

  return (
    <>
      <Navbar />

      <main className="pt-[72px] bg-white dark:bg-gray-950 transition-colors duration-500">
        {/* ================= HERO ================= */}

        <section className="border-b border-gray-100 dark:border-gray-800">
          <div className="px-6 py-16 mx-auto max-w-[95%] lg:px-8 lg:py-20">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
                Our Services
              </span>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-5xl">
                Digital solutions for modern businesses.
              </h1>

              <p className="max-w-2xl mt-5 text-base leading-7 text-gray-600 dark:text-gray-400 lg:text-lg">
                We design and develop professional websites, web applications,
                mobile apps and custom software that help businesses work
                better, serve their customers and grow.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <NavLink
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 hover:-translate-y-1"
                >
                  Start a Project
                  <FaArrowRight size={12} />
                </NavLink>

                <NavLink
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 border border-gray-200 rounded-lg dark:text-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900"
                >
                  View Our Work
                </NavLink>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-[95%]">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
                What We Do
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                Our Core Services
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                We provide practical software solutions designed to help
                businesses build, improve and grow their digital products.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                  className="p-5 transition-all duration-500 bg-white border border-gray-200 group dark:bg-gray-900 dark:border-gray-800 rounded-2xl hover:-translate-y-2 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-900"
                >
                  <div className="flex items-center justify-center w-10 h-10 text-blue-600 transition-all duration-500 bg-blue-50 dark:bg-blue-950/40 rounded-xl group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110">
                    {service.icon}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-gray-900 transition-colors duration-300 dark:text-white group-hover:text-blue-600">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>

                  <NavLink
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-5 text-xs font-semibold text-blue-600 transition-all duration-300 hover:gap-3"
                  >
                    Learn More
                    <FaArrowRight size={9} />
                  </NavLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TEAM ================= */}

        <section className="px-6 py-16 bg-gray-50 dark:bg-gray-900/50 lg:px-8">
          <div className="mx-auto max-w-[95%]">
            <div className="max-w-2xl mb-10">
              <span className="flex items-center gap-2 text-sm font-semibold tracking-wide text-blue-600 uppercase">
                <span className="w-6 h-0.5 bg-blue-600"></span>
                Our Team
              </span>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white lg:text-4xl">
                Meet the <span className="text-blue-600">people</span> behind
                our work
              </h2>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                Our team brings together developers, designers and technology
                specialists working together to build useful digital products.
              </p>
            </div>

            <div className="relative">
              {/* Previous Button */}

              <button
                type="button"
                onClick={() => scrollTeam("prev")}
                className="absolute left-0 z-10 items-center justify-center hidden w-12 h-12 transition-all duration-300 -translate-x-4 -translate-y-1/2 bg-white border border-gray-200 rounded-full shadow-xl top-1/2 md:flex dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-110"
                aria-label="Previous team member"
              >
                <FaChevronLeft className="text-sm text-gray-600 dark:text-gray-300" />
              </button>

              {/* Next Button */}

              <button
                type="button"
                onClick={() => scrollTeam("next")}
                className="absolute right-0 z-10 items-center justify-center hidden w-12 h-12 transition-all duration-300 translate-x-4 -translate-y-1/2 bg-white border border-gray-200 rounded-full shadow-xl top-1/2 md:flex dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-110"
                aria-label="Next team member"
              >
                <FaChevronRight className="text-sm text-gray-600 dark:text-gray-300" />
              </button>

              {/* Team List */}

              <div
                ref={teamRef}
                className="overflow-x-auto overflow-y-hidden team-grid scroll-smooth scrollbar-hide"
              >
                <div className="flex gap-5 pb-2">
                  {team.map((member) => (
                    <div
                      key={member.name}
                      className="team-item min-w-[280px] flex-1 p-6 text-center transition-all duration-500 bg-white border border-gray-200 rounded-2xl dark:bg-gray-900 dark:border-gray-800 hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800 group"
                    >
                      {/* Image */}

                      <div className="relative inline-block">
                        <div className="absolute inset-0 transition-opacity duration-500 rounded-full bg-blue-400/20 blur-2xl opacity-70 group-hover:opacity-100"></div>

                        <div className="relative p-1 rounded-full bg-gradient-to-br from-blue-100 to-transparent dark:from-blue-900/40">
                          <img
                            src={member.image}
                            alt={member.name}
                            loading="lazy"
                            className="object-cover w-24 h-24 mx-auto transition-transform duration-500 rounded-full group-hover:scale-105"
                          />
                        </div>

                        <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
                      </div>

                      {/* Name */}

                      <h3 className="mt-4 text-base font-bold text-gray-900 transition-colors duration-300 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {member.name}
                      </h3>

                      {/* Role */}

                      <p className="mt-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                        {member.role}
                      </p>

                      {/* Skills */}

                      <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                        {member.expertise.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 text-[10px] font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="w-12 h-0.5 mx-auto mt-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>

                      <button
                        type="button"
                        className="mt-4 text-xs font-medium text-gray-500 transition-all duration-300 opacity-0 dark:text-gray-400 group-hover:opacity-100 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        Connect →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-xs text-center text-gray-400 dark:text-gray-500 md:hidden">
                👆 Swipe to see more team members
              </p>
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}

        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="px-6 mx-auto max-w-[95%] lg:px-8">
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
                  className="p-6 transition-all duration-500 bg-white border border-gray-200 group rounded-2xl dark:bg-gray-900 dark:border-gray-800 hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800"
                >
                  <FaQuoteLeft className="text-2xl transition-colors duration-300 text-blue-600/30 group-hover:text-blue-600" />

                  <div className="flex gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} className="text-sm text-yellow-400" />
                    ))}
                  </div>

                  <p className="mt-4 text-sm italic leading-7 text-gray-600 dark:text-gray-300">
                    “{client.text}”
                  </p>

                  <div className="flex items-center gap-4 pt-4 mt-5 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex-shrink-0 overflow-hidden rounded-full w-14 h-14 ring-2 ring-blue-100 dark:ring-blue-900 ring-offset-2">
                      <img
                        src={client.avatar}
                        alt={client.name}
                        loading="lazy"
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                        {client.name}
                      </h3>

                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {client.role}
                      </p>

                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-[10px] text-green-500">
                          ✓ Verified Client
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}

            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-gray-200 mt-14 dark:border-gray-800">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="text-lg text-green-500">✓</span>
                98% satisfaction rate
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="text-lg text-green-500">✓</span>
                200+ happy clients
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="text-lg text-green-500">✓</span>
                4.9 average rating
              </div>
            </div>
          </div>
        </section>

        {/* ================= CAPABILITIES ================= */}

        <section className="px-6 py-16 bg-gray-50 dark:bg-gray-900/50 lg:px-8">
          <div className="mx-auto max-w-[95%]">
            <div className="max-w-2xl mb-10">
              <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                Why Choose Us
              </span>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                Built for real business needs
              </h2>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                We focus on performance, reliability, maintainability and
                professional user experience.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div
                  key={item.title}
                  className="p-5 transition-all duration-500 bg-white border border-gray-200 rounded-xl dark:bg-gray-900 dark:border-gray-800 hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="flex items-center justify-center w-10 h-10 text-blue-600 rounded-lg bg-blue-50 dark:bg-blue-950/40">
                    {item.icon}
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}

        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-[95%]">
            <div className="max-w-2xl mb-10">
              <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                Our Process
              </span>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                From idea to finished product
              </h2>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                We keep the development process clear and organized from the
                first conversation to final delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {process.map((item) => (
                <div
                  key={item.number}
                  className="p-5 transition-all duration-500 border border-gray-200 rounded-xl dark:border-gray-800 hover:-translate-y-2 hover:shadow-lg"
                >
                  <span className="text-sm font-bold text-blue-600">
                    {item.number}
                  </span>

                  <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-[95%]">
            <div className="p-8 text-center transition-all duration-500 bg-gray-800 rounded-2xl lg:p-12 hover:shadow-xl">
              <h2 className="text-2xl font-bold text-white lg:text-3xl">
                Have a project in mind?
              </h2>

              <p className="max-w-xl mx-auto mt-3 leading-7 text-blue-100">
                Tell us about your idea, business or existing system and let's
                discuss how we can build or improve it.
              </p>

              <NavLink
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 mt-6 text-sm font-semibold text-blue-600 transition-all duration-300 bg-white rounded-lg hover:bg-gray-100 hover:-translate-y-1"
              >
                Let's Talk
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

export default Services;
