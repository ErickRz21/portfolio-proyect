"use client";

import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";


const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    details: "",
  });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Scroll animations for footer sections
  const formRef = useScrollAnimation<HTMLFormElement>({
    translateY: 100,
    duration: 1200,
    easing: "easeOutElastic(1, .6)",
    threshold: 0.01,
  });

  const socialRef = useScrollAnimation<HTMLElement>({
    translateY: 80,
    duration: 1000,
    easing: "easeOutElastic(1, .6)",
    delay: 200,
    threshold: 0.01,
  });

  // Auto-clear status messages after 3 seconds
  useEffect(() => {
    if (status === "success" || status === "error") {
      const timer = setTimeout(() => {
        setStatus("");
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setStatus("success");
      setFormData({ name: "", email: "", details: "" });
    } else {
      setStatus("error");
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <footer className="pb-10">
        <div className="flex flex-col items-center px-4">
          <form ref={formRef} onSubmit={handleSubmit} className="text-box w-full space-y-6">
            <h2 className="mb-4 text-center text-2xl font-semibold">
              Let's Collaborate
            </h2>

            <div className="flex flex-col">
              <label htmlFor="name" className="mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name here"
                required
                className="contact-box transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="contact-box transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="details" className="mb-1">
                Project or Idea Details
              </label>
              <textarea
                id="details"
                name="details"
                rows={5}
                value={formData.details}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                required
                className="contact-box transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
              ></textarea>
            </div>

            <section className="flex justify-center">
              <button 
                type="submit" 
                className="btn-info py-3! transition-all duration-300 hover:scale-105 hover:shadow-lg" 
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send"}
              </button>
            </section>

            {status === "success" && (
              <p className="text-center text-sm text-green-600 dark:text-green-400">
                Message sent successfully!
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-sm text-red-600 dark:text-red-400">
                Something went wrong. Please try again.
              </p>
            )}
            {status === "Sending..." && (
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Sending...
              </p>
            )}
          </form>

          <section ref={socialRef} className="my-8 text-center">
            <div className="flex justify-center space-x-3 text-2xl">
              <a href="https://github.com/ErickRz21" className="icons transition-transform duration-300 hover:rotate-12 hover:scale-110">
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a href="" className="icons transition-transform duration-300 hover:rotate-12 hover:scale-110">
                <FontAwesomeIcon icon={faSquareLinkedin} />
              </a>
            </div>
          </section>

          {/* Copyright / Year */}
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()}. All rights not reserved
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
