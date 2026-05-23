import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaUser,
} from "react-icons/fa";

function TemplateThree({ data, darkMode, accentColor }) {

  return (
    <div
      className={`w-full h-[1123px] p-16 font-sans overflow-hidden ${
        darkMode
          ? "bg-[#111] text-white"
          : "bg-white text-black"
      }`}
    >

      <div
        className="border-b pb-8"
        style={{
          borderColor: accentColor,
        }}
      >

        <div className="flex justify-between items-start">

          <div>

            <h1
              className="text-6xl font-black"
              style={{
                color: accentColor,
              }}
            >
              {data.personal.name}
            </h1>

            <div className="flex gap-6 mt-5 text-sm opacity-80 flex-wrap">

              {data.personal.email && (

                <div className="flex items-center gap-2">

                  <FaEnvelope
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.email}</p>

                </div>

              )}

              {data.personal.phone && (

                <div className="flex items-center gap-2">

                  <FaPhone
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.phone}</p>

                </div>

              )}

              {data.personal.linkedin && (

                <div className="flex items-center gap-2">

                  <FaLinkedin
                    style={{
                      color: accentColor,
                    }}
                  />

                  <p>{data.personal.linkedin}</p>

                </div>

              )}

              {data.personal.github && (

                <div className="flex items-center gap-2">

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

        </div>

      </div>

      {data.summary && (

        <div className="mt-10">

          <h2
            className="text-xl font-bold uppercase tracking-widest flex items-center gap-3"
            style={{
              color: accentColor,
            }}
          >
            <FaUser />
            Profile
          </h2>

          <p className="mt-5 leading-8 opacity-80">
            {data.summary}
          </p>

        </div>

      )}

      {data.experience.some(
        (exp) =>
          exp.company ||
          exp.role
      ) && (

        <div className="mt-12">

          <h2
            className="text-xl font-bold uppercase tracking-widest flex items-center gap-3"
            style={{
              color: accentColor,
            }}
          >
            <FaBriefcase />
            Experience
          </h2>

          <div className="space-y-8 mt-6">

            {data.experience.map((exp, index) => (

              <div key={index}>

                <div className="flex justify-between">

                  <div>

                    <h3 className="text-2xl font-bold">
                      {exp.role}
                    </h3>

                    <p className="mt-2 opacity-80">
                      {exp.company}
                    </p>

                  </div>

                  <p className="opacity-60">
                    {exp.duration}
                  </p>

                </div>

                <p className="mt-4 leading-7 opacity-80">
                  {exp.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      )}

      <div className="grid grid-cols-2 gap-16 mt-12">

        {data.education.some(
          (edu) =>
            edu.college ||
            edu.degree
        ) && (

          <div>

            <h2
              className="text-xl font-bold uppercase tracking-widest flex items-center gap-3"
              style={{
                color: accentColor,
              }}
            >
              <FaGraduationCap />
              Education
            </h2>

            <div className="space-y-6 mt-6">

              {data.education.map((edu, index) => (

                <div key={index}>

                  <h3 className="text-lg font-bold">
                    {edu.degree}
                  </h3>

                  <p className="opacity-80 mt-1">
                    {edu.college}
                  </p>

                  <p className="opacity-60 mt-1">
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
              className="text-xl font-bold uppercase tracking-widest flex items-center gap-3"
              style={{
                color: accentColor,
              }}
            >
              <FaCode />
              Skills
            </h2>

            <p className="mt-6 leading-8 whitespace-pre-line opacity-80">
              {data.skills}
            </p>

          </div>

        )}

      </div>

      {data.projects.some(
        (project) =>
          project.title ||
          project.tech ||
          project.description
      ) && (

        <div className="mt-12">

          <h2
            className="text-xl font-bold uppercase tracking-widest flex items-center gap-3"
            style={{
              color: accentColor,
            }}
          >
            <FaCode />
            Projects
          </h2>

          <div className="space-y-8 mt-6">

            {data.projects.map((project, index) => (

              <div key={index}>

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-2 opacity-70">
                  {project.tech}
                </p>

                <p className="mt-4 leading-7 opacity-80">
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

export default TemplateThree;