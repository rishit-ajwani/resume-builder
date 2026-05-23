function EducationForm({ resumeData, setResumeData }) {

  const handleChange = (index, field, value) => {

    const updatedEducation = [...resumeData.education];

    updatedEducation[index][field] = value;

    setResumeData({
      ...resumeData,
      education: updatedEducation,
    });
  };

  const addEducation = () => {

    setResumeData({
      ...resumeData,

      education: [
        ...resumeData.education,

        {
          college: "",
          degree: "",
          year: "",
        },
      ],
    });
  };

  const removeEducation = (index) => {

    const updatedEducation =
      resumeData.education.filter(
        (_, i) => i !== index
      );

    setResumeData({
      ...resumeData,
      education: updatedEducation,
    });
  };

  return (
    <div className="mt-8 fade-in">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          Education
        </h2>

        <button
          onClick={addEducation}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300"
        >
          Add
        </button>

      </div>

      <div className="space-y-6">

        {resumeData.education.map((edu, index) => (

          <div
            key={index}
            className="border p-4 rounded-2xl"
          >

            <input
              type="text"
              placeholder="College"
              value={edu.college}
              onChange={(e) =>
                handleChange(
                  index,
                  "college",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <input
              type="text"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) =>
                handleChange(
                  index,
                  "degree",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <input
              type="text"
              placeholder="Year"
              value={edu.year}
              onChange={(e) =>
                handleChange(
                  index,
                  "year",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <button
              onClick={() => removeEducation(index)}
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

export default EducationForm;