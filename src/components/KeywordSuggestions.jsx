function KeywordSuggestions() {

  const keywords = [
    "React",
    "Node.js",
    "MongoDB",
    "REST API",
    "Tailwind CSS",
    "Git",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "Express.js",
  ];

  return (
    <div className="mt-8 fade-in">

      <h2 className="text-2xl font-bold mb-5">
        Suggested Keywords
      </h2>

      <div className="flex flex-wrap gap-3">

        {keywords.map((keyword) => (

          <div
            key={keyword}
            className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm"
          >
            {keyword}
          </div>

        ))}

      </div>

    </div>
  );
}

export default KeywordSuggestions;