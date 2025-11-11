import React, { useEffect, useState } from "react";

const Qoute = () => {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/quote");
      const json = await res.json();
      const data = json[0];
      setQuote(data.q);
      setAuthor(data.a);
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote("Couldn’t load today’s quote — please try again in a moment.");
      setAuthor("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section
      id="quotes"
      className="w-full py-20 bg-black flex flex-col items-center text-center px-6"
    >
      <h2 className="text-4xl md:text-5xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-pink-500">
        Daily Motivation
      </h2>

      <div className="max-w-3xl mx-auto bg-neutral-900 border border-sky-800/40 rounded-2xl shadow-lg hover:shadow-pink-400/30 transition-all p-10">
        <p className="italic text-2xl text-gray-100 mb-4 leading-relaxed min-h-[70px]">
          {loading
            ? "Gathering a little inspiration for you..."
            : quote
            ? `“${quote}”`
            : "No quote to show right now — but keep your head up."}
        </p>

        {author && (
          <p className="text-gray-400 font-medium tracking-wide">— {author}</p>
        )}

        <button
          onClick={fetchData}
          disabled={loading}
          className="mt-8 px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 to-pink-500 hover:from-pink-500 hover:to-sky-500 transition-transform transform hover:scale-105 disabled:opacity-50"
        >
          {loading ? "Fetching..." : "Get Another Quote"}
        </button>
      </div>
    </section>
  );
};

export default Qoute;
