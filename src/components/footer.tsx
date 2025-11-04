"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";

function getCurrentYear() {
  const date = new Date();
  const year = date.getFullYear();
  return year;
}

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    details: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", details: "" });
    } else {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <footer className="pb-10">
        <div className="flex flex-col items-center px-5">
          <form onSubmit={handleSubmit} className="text-box w-full space-y-6">
            <h2 className="mb-4 text-center text-2xl font-semibold">
              Let's Collaborate
            </h2>

            <div className="flex flex-col">
              <label htmlFor="name" className="mb-1 font-medium">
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
                className="contact-box"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="mb-1 font-medium">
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
                className="contact-box"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="details" className="mb-1 font-medium">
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
                className="contact-box"
              ></textarea>
            </div>

            <section className="flex justify-center">
              <button type="submit" className="btn-info py-3!">
                Send Message
              </button>
            </section>

            {status && <p className="text-center text-sm">{status}</p>}
          </form>

          <section className="my-6 text-center">
            <h1 className="mb-4 text-center text-2xl font-semibold">Socials</h1>
            <div className="flex justify-center space-x-3 text-2xl">
              <a href="https://github.com/ErickRz21" className="icons">
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a href="" className="icons">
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
