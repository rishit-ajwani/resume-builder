function ExperienceForm({ resumeData, setResumeData }) {

  const handleChange = (index, field, value) => {

    const updatedExperience = [...resumeData.experience];

    updatedExperience[index][field] = value;

    setResumeData({
      ...resumeData,
      experience: updatedExperience,
    });
  };

  const addExperience = () => {

    setResumeData({
      ...resumeData,

      experience: [
        ...resumeData.experience,

        {
          company: "",
          role: "",
          duration: "",
          description: "",
        },
      ],
    });
  };

  const removeExperience = (index) => {

    const updatedExperience =
      resumeData.experience.filter(
        (_, i) => i !== index
      );

    setResumeData({
      ...resumeData,
      experience: updatedExperience,
    });
  };

  return (
    <div className="mt-8 fade-in">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          Experience
        </h2>

        <button
          onClick={addExperience}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300"
        >
          Add
        </button>

      </div>

      <div className="space-y-6">

        {resumeData.experience.map((exp, index) => (

          <div
            key={index}
            className="border p-4 rounded-2xl"
          >

            <input
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) =>
                handleChange(
                  index,
                  "company",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <input
              type="text"
              placeholder="Role"
              value={exp.role}
              onChange={(e) =>
                handleChange(
                  index,
                  "role",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <input
              type="text"
              placeholder="Duration"
              value={exp.duration}
              onChange={(e) =>
                handleChange(
                  index,
                  "duration",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <textarea
              placeholder="Description"
              value={exp.description}
              onChange={(e) =>
                handleChange(
                  index,
                  "description",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl min-h-[120px] focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <button
              onClick={() => removeExperience(index)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ExperienceForm;