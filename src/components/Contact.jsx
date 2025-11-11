import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("⚠️ Please fill in all fields before sending your message.");
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="w-full py-20 bg-black text-white flex flex-col items-center px-6"
    >
      <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-sky-400">
        Get in Touch 💌
      </h2>

      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-8">
        {/* Info Section */}
        <div className="md:w-5/12 bg-neutral-900 border border-sky-500 rounded-2xl p-8 shadow-md">
          <h3 className="text-2xl font-semibold mb-4 text-sky-400">
            We’re here for you
          </h3>
          <p className="text-gray-300 leading-relaxed mb-6">
            Got a question, some feedback, or a bright idea to share? 
            We’d love to hear from you. Our friendly team usually replies 
            within 24–48 hours.
          </p>

          <div className="space-y-4 text-gray-300">
            <div className="p-4 rounded-xl bg-neutral-800 border border-neutral-700">
              <p className="text-sm text-gray-400">Email</p>
              <p className="font-medium text-white">support@awareness.org</p>
            </div>
            <div className="p-4 rounded-xl bg-neutral-800 border border-neutral-700">
              <p className="text-sm text-gray-400">Working Hours</p>
              <p className="font-medium text-white">Mon–Sat, 9:00–18:00 IST</p>
            </div>
            <div className="p-4 rounded-xl bg-neutral-800 border border-neutral-700">
              <p className="text-sm text-gray-400">Community</p>
              <p className="font-medium text-white">
                Be part of our volunteer and awareness circles 🌍
              </p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="md:flex-1 bg-neutral-900 border border-pink-500 rounded-2xl p-8 shadow-md">
          {submitted ? (
            <div className="rounded-xl p-6 bg-neutral-800 border border-pink-600 text-center">
              <p className="text-lg font-medium text-sky-200">
                ✅ Thanks for reaching out! Your message means a lot — we’ll get
                back to you soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="md:col-span-1 bg-neutral-800 text-white placeholder-gray-400 border border-neutral-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
                aria-label="Your Name"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="md:col-span-1 bg-neutral-800 text-white placeholder-gray-400 border border-neutral-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
                aria-label="Your Email"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                placeholder="Your Message"
                className="md:col-span-2 bg-neutral-800 text-white placeholder-gray-400 border border-neutral-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                aria-label="Your Message"
              />
              <div className="md:col-span-2 flex items-center justify-between gap-4">
                <p className="text-sm text-gray-400">
                  Your trust matters — everything you share stays private.
                </p>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-lg font-semibold text-white bg-pink-600 hover:bg-pink-700 transition-transform hover:scale-105"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
