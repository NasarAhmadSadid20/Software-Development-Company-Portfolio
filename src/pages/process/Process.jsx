import React, { useEffect, useRef, useState } from "react";

import {
  FaSearch,
  FaClipboardList,
  FaPaintBrush,
  FaCode,
  FaBug,
  FaRocket,
} from "react-icons/fa";

const Process = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We understand your business, goals, users and project requirements before development begins.",
      icon: <FaSearch />,
    },
    {
      number: "02",
      title: "Planning",
      description:
        "We define the project structure, features, roadmap and technology required for the product.",
      icon: <FaClipboardList />,
    },
    {
      number: "03",
      title: "Design",
      description:
        "We create a clean interface and practical user experience focused on your customers.",
      icon: <FaPaintBrush />,
    },
    {
      number: "04",
      title: "Development",
      description:
        "Our developers build the product using modern, reliable and maintainable technologies.",
      icon: <FaCode />,
    },
    {
      number: "05",
      title: "Testing",
      description:
        "We test functionality, responsiveness and performance before delivering the final product.",
      icon: <FaBug />,
    },
    {
      number: "06",
      title: "Launch",
      description:
        "We deploy the final product and help you keep it updated and reliable after launch.",
      icon: <FaRocket />,
    },
  ];

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 overflow-hidden transition-colors duration-500 bg-white dark:bg-gray-950"
    >
      <div className="max-w-6xl px-5 mx-auto sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div
          className={`max-w-2xl mb-12 transition-all duration-1000 ease-out ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
            How We Work
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Our Development Process
          </h2>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            A clear and transparent process that helps us turn ideas into
            reliable digital products.
          </p>
        </div>

        {/* ================= PROCESS CARDS ================= */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              style={{
                transitionDelay: isVisible
                  ? `${index * 120}ms`
                  : "0ms",
              }}
              className={`
                p-6
                bg-white
                border border-gray-200
                group
                dark:bg-gray-900
                dark:border-gray-800
                rounded-2xl

                transition-all
                duration-700
                ease-out

                hover:-translate-y-2
                hover:shadow-xl
                hover:border-blue-200
                dark:hover:border-blue-800

                ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-12 scale-95"
                }
              `}
            >
              {/* Top */}
              <div className="flex items-center justify-between">

                {/* Icon */}
                <div
                  className="
                    flex
                    items-center
                    justify-center
                    w-11
                    h-11
                    text-blue-600
                    transition-all
                    duration-500
                    bg-blue-50
                    dark:bg-blue-500/10
                    rounded-xl

                    group-hover:bg-blue-600
                    group-hover:text-white
                    group-hover:scale-110
                    group-hover:rotate-6
                  "
                >
                  {step.icon}
                </div>

                {/* Number */}
                <span
                  className="
                    text-3xl
                    font-bold
                    text-gray-100
                    transition-all
                    duration-500
                    dark:text-gray-800

                    group-hover:text-blue-100
                    dark:group-hover:text-blue-950

                    group-hover:scale-110
                  "
                >
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <h3
                className="
                  mt-6
                  text-xl
                  font-bold
                  text-gray-900
                  transition-all
                  duration-300
                  dark:text-white
                  group-hover:text-blue-600
                  group-hover:translate-x-1
                "
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className="
                  mt-3
                  text-sm
                  leading-7
                  text-gray-600
                  transition-colors
                  duration-300
                  dark:text-gray-400
                "
              >
                {step.description}
              </p>

              {/* Bottom line */}
              <div
                className="
                  w-0
                  h-0.5
                  mt-5
                  bg-blue-600
                  rounded-full
                  transition-all
                  duration-500
                  group-hover:w-12
                "
              />
            </div>
          ))}
        </div>

        {/* ================= STATS ================= */}
        <div
          style={{
            transitionDelay: isVisible ? "850ms" : "0ms",
          }}
          className={`
            grid
            grid-cols-2
            mt-12
            overflow-hidden
            bg-white
            border
            border-gray-200
            dark:bg-gray-900
            dark:border-gray-800
            rounded-2xl

            transition-all
            duration-1000
            ease-out

            ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }

            md:grid-cols-4
          `}
        >

          {/* Projects */}
          <div
            className="
              p-6
              text-center
              border-b
              border-gray-200
              dark:border-gray-800
              md:border-b-0
              md:border-r
              transition-all
              duration-300
              hover:bg-gray-50
              dark:hover:bg-gray-800/50
              group
            "
          >
            <p
              className="
                text-3xl
                font-bold
                text-blue-600
                transition-transform
                duration-300
                group-hover:scale-110
              "
            >
              120+
            </p>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Projects Completed
            </p>
          </div>

          {/* Clients */}
          <div
            className="
              p-6
              text-center
              border-b
              border-gray-200
              dark:border-gray-800
              md:border-b-0
              md:border-r
              transition-all
              duration-300
              hover:bg-gray-50
              dark:hover:bg-gray-800/50
              group
            "
          >
            <p
              className="
                text-3xl
                font-bold
                text-blue-600
                transition-transform
                duration-300
                group-hover:scale-110
              "
            >
              50+
            </p>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Happy Clients
            </p>
          </div>

          {/* Experience */}
          <div
            className="
              p-6
              text-center
              border-r
              border-gray-200
              dark:border-gray-800
              transition-all
              duration-300
              hover:bg-gray-50
              dark:hover:bg-gray-800/50
              group
            "
          >
            <p
              className="
                text-3xl
                font-bold
                text-blue-600
                transition-transform
                duration-300
                group-hover:scale-110
              "
            >
              6+
            </p>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Years Experience
            </p>
          </div>

          {/* Team */}
          <div
            className="
              p-6
              text-center
              transition-all
              duration-300
              hover:bg-gray-50
              dark:hover:bg-gray-800/50
              group
            "
          >
            <p
              className="
                text-3xl
                font-bold
                text-blue-600
                transition-transform
                duration-300
                group-hover:scale-110
              "
            >
              20+
            </p>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Team Members
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;