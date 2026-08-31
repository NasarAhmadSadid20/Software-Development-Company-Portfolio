import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes, FaMoon, FaSun, FaArrowRight } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleTheme = () => {
    const dark = !isDark;

    setIsDark(dark);

    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const navLinks = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Portfolio", "/portfolio"],
    ["Contact", "/contact"],
  ];

  const desktopLink = ({ isActive }) =>
    `relative text-sm font-medium transition-all duration-300
    ${
      isActive
        ? "text-blue-600"
        : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
    }`;

  return (
    <>
      <nav
        className="
        fixed top-0 left-0 right-0 z-50
        h-[72px]
        border-b border-gray-200/70 dark:border-gray-800
        bg-white/95 dark:bg-gray-950/95
        backdrop-blur-xl
        transition-all duration-300
        "
      >
        <div className="flex items-center justify-between h-full px-5 mx-auto max-w-[95%] sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="
            text-2xl font-bold tracking-tight
            transition-transform duration-300
            hover:scale-[1.02]
            "
          >
            <span className="text-gray-900 dark:text-white">Tech</span>
            <span className="text-blue-600">Learn</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden gap-8 md:flex">
            {navLinks.map(([label, path]) => (
              <NavLink key={path} to={path} className={desktopLink}>
                {label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="items-center hidden gap-3 md:flex">
            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-10 h-10 text-gray-600 transition-all duration-300 bg-gray-100 rounded-xl dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
              aria-label="Toggle theme"
            >
              <span className="transition-transform duration-500">
                {isDark ? <FaSun size={15} /> : <FaMoon size={15} />}
              </span>
            </button>

            {/* CTA */}
            <NavLink
              to="/contact"
              className="
              flex items-center gap-2
              px-5 py-2.5
              text-sm font-semibold text-white
              bg-blue-600
              rounded-xl
              shadow-sm
              hover:bg-blue-700
              hover:shadow-lg hover:shadow-blue-600/20
              hover:-translate-y-0.5
              active:translate-y-0
              transition-all duration-300
              "
            >
              Start a Project
            </NavLink>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-10 h-10 text-gray-600 transition-all duration-300 bg-gray-100 rounded-xl dark:bg-gray-800 dark:text-gray-300 active:scale-90"
            >
              <span className="transition-transform duration-500">
                {isDark ? <FaSun size={15} /> : <FaMoon size={15} />}
              </span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-10 h-10 text-gray-700 transition-all duration-300 bg-gray-100 rounded-xl dark:text-gray-200 dark:bg-gray-800 active:scale-90"
            >
              <span className="transition-all duration-300">
                {isOpen ? <FaTimes /> : <FaBars />}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      <div
        onClick={closeMenu}
        className={`
          fixed inset-0 z-40
          bg-black/40 backdrop-blur-sm
          transition-opacity duration-300
          md:hidden
          ${isOpen ? "visible opacity-100" : "invisible opacity-0"}
        `}
      />

      {/* Mobile Menu */}
      <div
        className={`
          fixed top-[72px] right-0 z-50
          w-[290px]
          h-[calc(100vh-72px)]
          bg-white dark:bg-gray-950
          border-l border-gray-200 dark:border-gray-800
          shadow-2xl
          transition-transform duration-500 ease-out
          md:hidden
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full p-6">
          <div className="pb-5 border-b border-gray-100 dark:border-gray-800">
            <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
              Navigation
            </p>
          </div>

          <div className="flex flex-col gap-2 mt-6">
            {navLinks.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `
                  px-4 py-3
                  rounded-xl
                  font-medium
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 translate-x-1"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 hover:translate-x-1"
                  }
                  `
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className="
            flex items-center justify-center gap-2
            px-5 py-3
            mt-6
            font-semibold text-white
            bg-blue-600
            rounded-xl
            hover:bg-blue-700
            hover:-translate-y-0.5
            transition-all duration-300
            "
          >
            Start a Project
            <FaArrowRight size={11} />
          </NavLink>

          <div className="pt-5 mt-auto border-t border-gray-100 dark:border-gray-800">
            <p className="text-xs text-center text-gray-400">
              © 2026 TechLearn
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
