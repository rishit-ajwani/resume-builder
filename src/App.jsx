import { useEffect, useRef, useState } from "react";

import { useReactToPrint } from "react-to-print";

import { toPng } from "html-to-image";

import initialData from "./data/initialData";

import PersonalForm from "./components/forms/PersonalForm";
import SummaryForm from "./components/forms/SummaryForm";
import SkillsForm from "./components/forms/SkillsForm";
import EducationForm from "./components/forms/EducationForm";
import ExperienceForm from "./components/forms/ExperienceForm";
import ProjectsForm from "./components/forms/ProjectsForm";

import TemplateOne from "./components/templates/TemplateOne";
import TemplateTwo from "./components/templates/TemplateTwo";
import TemplateThree from "./components/templates/TemplateThree";

import AtsScore from "./components/AtsScore";

import KeywordSuggestions from "./components/KeywordSuggestions";

function App() {

  const [resumeData, setResumeData] = useState(() => {

    const savedData = localStorage.getItem("resumeData");

    return savedData
      ? JSON.parse(savedData)
      : initialData;
  });

  const [selectedTemplate, setSelectedTemplate] = useState("one");

  const [darkMode, setDarkMode] = useState(false);

  const [accentColor, setAccentColor] = useState("#2563eb");

  const [zoom, setZoom] = useState(1);

  const resumeRef = useRef();

  useEffect(() => {

    localStorage.setItem(
      "resumeData",
      JSON.stringify(resumeData)
    );

  }, [resumeData]);

  const resetResume = () => {

    localStorage.removeItem("resumeData");

    window.location.reload();
  };

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: "resume",
  });

  const downloadImage = async () => {

    if (!resumeRef.current) return;

    const dataUrl = await toPng(
      resumeRef.current,
      {
        cacheBust: true,
      }
    );

    const link = document.createElement("a");

    link.download = "resume.png";

    link.href = dataUrl;

    link.click();
  };

  return (
    <div
      className={`min-h-screen p-4 md:p-6 transition-all duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-black via-gray-900 to-black text-white"
          : "bg-gradient-to-br from-gray-100 to-gray-200 text-black"
      }`}
    >

      <div className="sticky top-0 z-50 mb-8 no-print">

        <div
          className={`glass-card rounded-3xl p-5 border flex flex-col md:flex-row justify-between items-center gap-5 ${
            darkMode
              ? "border-gray-700"
              : "border-white"
          }`}
        >

          <div>

            <h1 className="text-4xl md:text-5xl font-black">
              Resume Builder
            </h1>

            <p className="opacity-70 mt-2">
              Create premium ATS-friendly resumes
            </p>

            <p className="opacity-60 text-sm mt-2">
              {new Date().toLocaleDateString()}
            </p>

          </div>

          <div className="flex gap-4 flex-wrap items-center">

            <input
              type="color"
              value={accentColor}
              onChange={(e) =>
                setAccentColor(e.target.value)
              }
              className="w-14 h-14 rounded-2xl cursor-pointer"
            />

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-5 py-3 rounded-2xl text-white font-semibold hover:scale-105 transition-all duration-300 ${
                darkMode
                  ? "bg-yellow-500"
                  : "bg-black"
              }`}
            >
              {darkMode ? "Light" : "Dark"}
            </button>

          </div>

        </div>

      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">

        <div
          className={`glass-card p-6 rounded-3xl shadow-2xl overflow-y-auto lg:h-screen no-print border ${
            darkMode
              ? "border-gray-700"
              : "border-white"
          }`}
        >

          <div className="flex flex-wrap gap-3 mb-6">

            <button
              onClick={() => setSelectedTemplate("one")}
              className={`px-5 py-3 rounded-2xl text-white font-semibold transition-all ${
                selectedTemplate === "one"
                  ? "scale-105"
                  : "opacity-70"
              }`}
              style={{
                background: accentColor,
              }}
            >
              Modern
            </button>

            <button
              onClick={() => setSelectedTemplate("two")}
              className={`px-5 py-3 rounded-2xl text-white font-semibold transition-all ${
                selectedTemplate === "two"
                  ? "scale-105"
                  : "opacity-70"
              }`}
              style={{
                background: accentColor,
              }}
            >
              Corporate
            </button>

            <button
              onClick={() => setSelectedTemplate("three")}
              className={`px-5 py-3 rounded-2xl text-white font-semibold transition-all ${
                selectedTemplate === "three"
                  ? "scale-105"
                  : "opacity-70"
              }`}
              style={{
                background: accentColor,
              }}
            >
              Minimal
            </button>

          </div>

          <PersonalForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

          <SummaryForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

          <AtsScore
            resumeData={resumeData}
          />

          <KeywordSuggestions />

          <SkillsForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

          <EducationForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

          <ExperienceForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

          <ProjectsForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

        </div>

        <div className="lg:sticky lg:top-6 h-fit overflow-x-auto">

          {!resumeData.personal.name &&
           !resumeData.summary &&
           !resumeData.skills && (

            <div className="text-center mb-6 opacity-70">

              Start filling your resume to see live preview

            </div>

          )}

          <div
            ref={resumeRef}
            className={`rounded-3xl shadow-2xl w-[794px] min-w-[794px] h-[1123px] overflow-hidden mx-auto origin-top transition-all duration-300 ${
              darkMode
                ? "bg-gray-900 text-white"
                : "bg-white text-black"
            }`}
            style={{
              transform: `scale(${zoom})`,
            }}
          >

            {selectedTemplate === "one" ? (

              <TemplateOne
                data={resumeData}
                darkMode={darkMode}
                accentColor={accentColor}
              />

            ) : selectedTemplate === "two" ? (

              <TemplateTwo
                data={resumeData}
                darkMode={darkMode}
                accentColor={accentColor}
              />

            ) : (

              <TemplateThree
                data={resumeData}
                darkMode={darkMode}
                accentColor={accentColor}
              />

            )}

          </div>

        </div>

      </div>

      <div className="fixed bottom-80 right-6 flex flex-col gap-4 z-50 no-print">

        <button
          onClick={() =>
            setZoom((prev) => prev + 0.1)
          }
          className="bg-black text-white w-14 h-14 rounded-full font-bold text-2xl hover:scale-110 transition-all duration-300"
        >
          +
        </button>

        <button
          onClick={() =>
            setZoom((prev) =>
              Math.max(0.5, prev - 0.1)
            )
          }
          className="bg-black text-white w-14 h-14 rounded-full font-bold text-2xl hover:scale-110 transition-all duration-300"
        >
          −
        </button>

      </div>

      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50 no-print">

        <button
          onClick={downloadImage}
          className="bg-purple-600 text-white px-6 py-4 rounded-full shadow-2xl font-bold hover:scale-110 transition-all duration-300"
        >
          PNG
        </button>

        <button
          onClick={handlePrint}
          className="text-white px-6 py-4 rounded-full shadow-2xl font-bold hover:scale-110 transition-all duration-300"
          style={{
            background: accentColor,
          }}
        >
          PDF
        </button>

        <button
          onClick={resetResume}
          className="bg-red-500 text-white px-6 py-4 rounded-full shadow-2xl font-bold hover:scale-110 transition-all duration-300"
        >
          Reset
        </button>

      </div>

    </div>
  );
}

export default App;