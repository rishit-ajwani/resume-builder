import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
} from "react-icons/fa";

function TemplateTwo({ data, darkMode, accentColor }) {

  return (
    <div
      className={`w-full h-[1123px] p-12 overflow-hidden ${
        darkMode
          ? "bg-black text-white"
          : "bg-[#f5f5f5] text-gray-800"
      }`}
    >

      <div className="flex justify-between items-start">

        <div className="flex gap-6 items-center">

          {data.personal.image && (

            <img
              src={data.personal.image}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover border-4"
              style={{
                borderColor: accentColor,
              }}
            />

          )}

          <div>

            <h1
              className="text-5xl font-bold"
              style={{
                color: accentColor,
              }}
            >
              {data.personal.name}
            </h1>

            {data.summary && (

              <p className="mt-4 max-w-[400px] text-sm leading-6 opacity-80">
                {data.summary}
              </p>

            )}

          </div>

        </div>

        <div className="text-sm space-y-3">

          {data.personal.email && (

            <div className="flex items-center gap-3">

              <FaEnvelope style={{ color: accentColor }} />

              <p>{data.personal.email}</p>

            </div>

          )}

          {data.personal.phone && (

            <div className="flex items-center gap-3">

              <FaPhone style={{ color: accentColor }} />

              <p>{data.personal.phone}</p>

            </div>

          )}

          {data.personal.linkedin && (

            <div className="flex items-center gap-3">

              <FaLinkedin style={{ color: accentColor }} />

              <p>{data.personal.linkedin}</p>

            </div>

          )}

          {data.personal.github && (

            <div className="flex items-center gap-3">

              <FaGithub style={{ color: accentColor }} />

              <p>{data.personal.github}</p>

            </div>

          )}

        </div>

      </div>

      {data.experience.some(
        (exp) =>
          exp.company ||
          exp.role ||
          exp.duration ||
          exp.description
      ) && (

        <div className="mt-10">

          <h2
            className="text-2xl font-bold border-b pb-3 flex items-center gap-3"
            style={{
              borderColor: accentColor,
              color: accentColor,
            }}
          >
            <FaBriefcase />
            EXPERIENCE
          </h2>

          <div className="mt-6 space-y-8">

            {data.experience.map((exp, index) => (

              <div key={index}>

                <div className="flex justify-between">

                  <div>

                    <h3 className="text-xl font-semibold">
                      {exp.role}
                    </h3>

                    <p className="mt-1">
                      {exp.company}
                    </p>

                  </div>

                  <p className="text-sm opacity-70">
                    {exp.duration}
                  </p>

                </div>

                <p className="mt-4 leading-7 text-sm opacity-80">
                  {exp.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      )}

      <div className="mt-10 grid grid-cols-2 gap-10">

        {data.education.some(
          (edu) =>
            edu.college ||
            edu.degree ||
            edu.year
        ) && (

          <div>

            <h2
              className="text-2xl font-bold border-b pb-3 flex items-center gap-3"
              style={{
                borderColor: accentColor,
                color: accentColor,
              }}
            >
              <FaGraduationCap />
              EDUCATION
            </h2>

            <div className="mt-6 space-y-5">

              {data.education.map((edu, index) => (

                <div key={index}>

                  <h3 className="text-lg font-semibold">
                    {edu.degree}
                  </h3>

                  <p className="mt-1">
                    {edu.college}
                  </p>

                  <p className="text-sm opacity-70 mt-1">
                    {edu.year}
                  </p>

                </div>
              ))}

            </div>

          </div>

        )}

        {data.skills && (

          <div>

            <h2
              className="text-2xl font-bold border-b pb-3 flex items-center gap-3"
              style={{
                borderColor: accentColor,
                color: accentColor,
              }}
            >
              <FaCode />
              SKILLS
            </h2>

            <div className="mt-6 whitespace-pre-line leading-7 text-sm">

              {data.skills}

            </div>

          </div>

        )}

      </div>

      {data.projects.some(
        (project) =>
          project.title ||
          project.tech ||
          project.description
      ) && (

        <div className="mt-10">

          <h2
            className="text-2xl font-bold border-b pb-3 flex items-center gap-3"
            style={{
              borderColor: accentColor,
              color: accentColor,
            }}
          >
            <FaCode />
            PROJECTS
          </h2>

          <div className="mt-6 space-y-6">

            {data.projects.map((project, index) => (

              <div key={index}>

                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-sm font-medium mt-1">
                  {project.tech}
                </p>

                <p className="mt-3 leading-7 text-sm opacity-80">
                  {project.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      )}

    </div>
  );
}

export default TemplateTwo;