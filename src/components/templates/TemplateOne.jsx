import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaAddressCard,
} from "react-icons/fa";

function TemplateOne({ data, darkMode, accentColor }) {

  const hasContact =
    data.personal.email ||
    data.personal.phone ||
    data.personal.linkedin ||
    data.personal.github;

  return (
    <div
      className={`w-full h-[1123px] flex font-sans overflow-hidden ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-gray-800"
      }`}
    >

      <div
        className="w-[30%] p-8"
        style={{
          background: darkMode
            ? "#000"
            : "#f3f4f6",
        }}
      >

        {data.personal.image && (

          <img
            src={data.personal.image}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-white"
          />

        )}

        {data.personal.name && (

          <h1 className="text-3xl font-bold leading-tight text-center">
            {data.personal.name}
          </h1>

        )}

        {hasContact && (

          <div className="mt-10">

            <h2
              className="text-lg font-bold border-b pb-2 flex items-center gap-3"
              style={{
                borderColor: accentColor,
              }}
            >
              <FaAddressCard
                style={{
                  color: accentColor,
                }}
              />

              CONTACT
            </h2>

            <div className="mt-5 space-y-4 text-sm">

              {data.personal.email && (

                <div className="flex items-center gap-3">

                  <FaEnvelope
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.email}</p>

                </div>

              )}

              {data.personal.phone && (

                <div className="flex items-center gap-3">

                  <FaPhone
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.phone}</p>

                </div>

              )}

              {data.personal.linkedin && (

                <div className="flex items-center gap-3">

                  <FaLinkedin
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.linkedin}</p>

                </div>

              )}

              {data.personal.github && (

                <div className="flex items-center gap-3">

                  <FaGithub
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.github}</p>

                </div>

              )}

            </div>

          </div>

        )}

        {data.skills && (

          <div className="mt-10">

            <h2
              className="text-lg font-bold border-b pb-2 flex items-center gap-3"
              style={{
                borderColor: accentColor,
              }}
            >
              <FaCode
                style={{
                  color: accentColor,
                }}
              />

              SKILLS
            </h2>

            <div className="mt-4 text-sm whitespace-pre-line leading-7">

              {data.skills}

            </div>

          </div>

        )}

      </div>

      <div className="w-[70%] p-10 overflow-hidden">

        {data.summary && (

          <div>

            <h2
              className="text-2xl font-bold border-b pb-3"
              style={{
                borderColor: accentColor,
                color: accentColor,
              }}
            >
              PROFILE
            </h2>

            <p className="mt-4 leading-7 text-sm opacity-80">
              {data.summary}
            </p>

          </div>

        )}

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

            <div className="mt-6 space-y-7">

              {data.experience.map((exp, index) => (

                <div key={index}>

                  <div className="flex justify-between">

                    <h3 className="text-lg font-semibold">
                      {exp.role}
                    </h3>

                    <p className="text-sm opacity-70">
                      {exp.duration}
                    </p>

                  </div>

                  <p className="font-medium mt-1">
                    {exp.company}
                  </p>

                  <p className="mt-3 text-sm leading-6 opacity-80">
                    {exp.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        )}

        {data.education.some(
          (edu) =>
            edu.college ||
            edu.degree ||
            edu.year
        ) && (

          <div className="mt-10">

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

            <div className="mt-6 space-y-6">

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

                  <h3 className="text-lg font-semibold">
                    {project.title}
                  </h3>

                  <p className="text-sm font-medium mt-1">
                    {project.tech}
                  </p>

                  <p className="mt-3 text-sm leading-6 opacity-80">
                    {project.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default TemplateOne;