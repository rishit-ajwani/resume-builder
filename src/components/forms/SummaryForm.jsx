function SummaryForm({ resumeData, setResumeData }) {

  const summary = resumeData.summary || "";

  return (
    <div className="mt-8 fade-in">

      <div className="flex justify-between items-center mb-3">

        <h2 className="text-2xl font-bold">
          Professional Summary
        </h2>

        <p className="text-sm opacity-70">
          {summary.length}/300
        </p>

      </div>

      <textarea
        maxLength={300}
        placeholder="Write a professional summary..."
        value={summary}
        onChange={(e) =>
          setResumeData({
            ...resumeData,
            summary: e.target.value,
          })
        }
        className="w-full border p-4 rounded-2xl h-36 focus:outline-none focus:ring-2 transition-all duration-300"
      />

    </div>
  );
}

export default SummaryForm;