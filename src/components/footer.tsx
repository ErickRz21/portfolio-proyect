"use client"

import { useState } from "react";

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
        <div className="flex flex-col items-center">
          {/* Grid for Socials & Contact */}
          <div className="grid w-full max-w-xs grid-cols-1 justify-items-center gap-0 text-center sm:grid-cols-2">
            {/* Socials Column */}
            <div>
              <h3 className="mb-2 font-semibold">Socials</h3>
              <ul className="space-y-2">
                <li>
                  <a href="">LinkedIn</a>
                </li>
                <li>
                  <a href="">GitHub</a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="mb-2 font-semibold">Contact</h3>
              <ul className="space-y-1">
                <li>
                  <a href="mailto:example@gmail.com">Mail</a>
                </li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 text-box"
          >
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
                placeholder="Your full name"
                required
                className="rounded-lg border p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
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
                className="rounded-lg border p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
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
                className="rounded-lg border p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              ></textarea>
            </div>

            <button type="submit" className="btn-info w-full! py-3!">
              Send Message
            </button>

            {status && (
              <p className="text-center text-sm">
                {status}
              </p>
            )}
          </form>

          {/* Copyright / Year */}
          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()}. All rights not reserved
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
