function AtsScore({ resumeData }) {

  let score = 0;

  if (resumeData.personal.name) score += 10;

  if (resumeData.personal.email) score += 10;

  if (resumeData.skills) score += 20;

  if (resumeData.summary) score += 20;

  if (
    resumeData.experience.some(
      (exp) => exp.company
    )
  ) {
    score += 20;
  }

  if (
    resumeData.projects.some(
      (project) => project.title
    )
  ) {
    score += 20;
  }

  return (
    <div className="mt-8 fade-in">

      <div className="flex justify-between mb-3">

        <h2 className="text-2xl font-bold">
          ATS Score
        </h2>

        <p className="font-bold">
          {score}/100
        </p>

      </div>

      <div className="w-full h-4 bg-gray-300 rounded-full overflow-hidden">

        <div
          className="h-full bg-green-500 transition-all duration-500"
          style={{
            width: `${score}%`,
          }}
        />

      </div>

    </div>
  );
}

export default AtsScore;