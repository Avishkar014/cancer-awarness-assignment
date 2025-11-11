import React from "react";

const Stories = () => {
  const stories = [
    {
      name: "Anita Sharma",
      summary:
        "A breast cancer survivor who turned her recovery into a mission to spread awareness in rural communities.",
    },
    {
      name: "Rajesh Patel",
      summary:
        "Battled leukemia and now mentors newly diagnosed patients with practical and emotional guidance.",
    },
    {
      name: "Sara Khan",
      summary:
        "A caregiver who shares the power of compassion and balance in supporting her loved one through treatment.",
    },
  ];

  return (
    <section
      id="stories" // 🔗 connects navbar link
      className="w-full min-h-screen bg-black text-white py-20 px-6 md:px-12 flex flex-col items-center scroll-mt-24"
    >
      <h1 className="text-4xl md:text-5xl font-extrabold text-sky-400 mb-10 text-center">
        Stories of Strength
      </h1>

      <p className="text-gray-300 max-w-2xl text-center mb-12">
        Real people. Real courage. Each story shines a light of hope and reminds us that no one faces cancer alone.
      </p>

      <div className="grid gap-8 md:grid-cols-3 w-full max-w-6xl">
        {stories.map((story, index) => (
          <div
            key={index}
            className="bg-neutral-900 border border-pink-500/40 p-6 rounded-2xl text-center shadow-md hover:shadow-sky-400/20 transition-transform hover:-translate-y-1"
          >
            <h2 className="text-xl font-semibold text-pink-400 mb-3">
              {story.name}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {story.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stories;
