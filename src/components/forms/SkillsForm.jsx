function SkillsForm({ resumeData, setResumeData }) {

  return (
    <div className="mt-8 fade-in">

      <h2 className="text-2xl font-bold mb-5">
        Skills
      </h2>

      <textarea
        placeholder="React, Node.js, MongoDB..."
        value={resumeData.skills}
        onChange={(e) =>
          setResumeData({
            ...resumeData,
            skills: e.target.value,
          })
        }
        className="w-full border p-4 rounded-2xl h-36 focus:outline-none focus:ring-2 transition-all duration-300"
      />

    </div>
  );
}

export default SkillsForm;