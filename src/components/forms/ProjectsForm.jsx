function ProjectsForm({ resumeData, setResumeData }) {

  const handleChange = (index, field, value) => {

    const updatedProjects = [...resumeData.projects];

    updatedProjects[index][field] = value;

    setResumeData({
      ...resumeData,
      projects: updatedProjects,
    });
  };

  const addProject = () => {

    setResumeData({
      ...resumeData,

      projects: [
        ...resumeData.projects,

        {
          title: "",
          tech: "",
          description: "",
        },
      ],
    });
  };

  const removeProject = (index) => {

    const updatedProjects =
      resumeData.projects.filter(
        (_, i) => i !== index
      );

    setResumeData({
      ...resumeData,
      projects: updatedProjects,
    });
  };

  return (
    <div className="mt-8 fade-in">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          Projects
        </h2>

        <button
          onClick={addProject}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300"
        >
          Add
        </button>

      </div>

      <div className="space-y-6">

        {resumeData.projects.map((project, index) => (

          <div
            key={index}
            className="border p-4 rounded-2xl"
          >

            <input
              type="text"
              placeholder="Project Title"
              value={project.title}
              onChange={(e) =>
                handleChange(
                  index,
                  "title",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <input
              type="text"
              placeholder="Tech Stack"
              value={project.tech}
              onChange={(e) =>
                handleChange(
                  index,
                  "tech",
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 transition-all duration-300"
            />

            <textarea
              placeholder="Project Description"
              value={project.description}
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
              onClick={() => removeProject(index)}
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

export default ProjectsForm;