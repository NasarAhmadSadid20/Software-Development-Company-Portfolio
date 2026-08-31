import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="text-gray-400 bg-gray-950">
      <div
        ref={footerRef}
        className="px-6 py-16 mx-auto max-w-[95%] lg:px-8 scroll-fade-up"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <NavLink to="/" className="inline-block">
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Tech<span className="text-blue-500">Learn</span>
              </h2>
            </NavLink>

            <p className="max-w-sm mt-5 text-sm leading-7 text-gray-400">
              We design and develop modern websites, web applications,
              mobile apps, and custom software solutions for growing
              businesses.
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="flex items-center justify-center w-10 h-10 transition border border-gray-800 rounded-xl hover:text-white hover:bg-gray-800"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex items-center justify-center w-10 h-10 transition border border-gray-800 rounded-xl hover:text-white hover:bg-gray-800"
              >
                <FaLinkedinIn size={15} />
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="flex items-center justify-center w-10 h-10 transition border border-gray-800 rounded-xl hover:text-white hover:bg-gray-800"
              >
                <FaGithub size={15} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex items-center justify-center w-10 h-10 transition border border-gray-800 rounded-xl hover:text-white hover:bg-gray-800"
              >
                <FaYoutube size={15} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white">Services</h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <NavLink
                  to="/services"
                  className="transition hover:text-white"
                >
                  Web Development
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className="transition hover:text-white"
                >
                  Mobile App Development
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className="transition hover:text-white"
                >
                  UI/UX Design
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className="transition hover:text-white"
                >
                  Custom Software
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className="transition hover:text-white"
                >
                  AI & Automation
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white">Company</h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <NavLink to="/about" className="transition hover:text-white">
                  About Us
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/portfolio"
                  className="transition hover:text-white"
                >
                  Our Work
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className="transition hover:text-white"
                >
                  Services
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className="transition hover:text-white"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white">Get in Touch</h3>

            <div className="mt-5 space-y-4 text-sm">

              <div className="flex items-start gap-3">
                <FaEnvelope className="mt-1 text-blue-500" />
                <span>techlearn2026@gmail.com</span>
              </div>

              <div className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 text-blue-500" />
                <span>+93 728 691 109</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-blue-500" />
                <span>Herat, Afghanistan</span>
              </div>

            </div>
          </div>
        </div>

        <div className="pt-8 mt-12 text-sm text-center border-t border-gray-800">
          <p>
            © {currentYear} TechLearn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;