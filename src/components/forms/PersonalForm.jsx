import { useState } from "react";

function PersonalForm({ resumeData, setResumeData }) {

  const [open, setOpen] = useState(true);

  const handleChange = (field, value) => {

    setResumeData({
      ...resumeData,

      personal: {
        ...resumeData.personal,
        [field]: value,
      },
    });
  };

  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      handleChange("image", reader.result);

    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="mt-8 fade-in">

      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >

        <h2 className="text-2xl font-bold">
          Personal Details
        </h2>

        <button className="text-xl">
          {open ? "−" : "+"}
        </button>

      </div>

      {open && (

        <div className="space-y-4 mt-5">

          <input
            type="text"
            placeholder="Full Name"
            value={resumeData.personal.name}
            onChange={(e) =>
              handleChange("name", e.target.value)
            }
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
          />

          <input
            type="email"
            placeholder="Email"
            value={resumeData.personal.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
          />

          <input
            type="text"
            placeholder="Phone"
            value={resumeData.personal.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value)
            }
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
          />

          <input
            type="text"
            placeholder="LinkedIn"
            value={resumeData.personal.linkedin}
            onChange={(e) =>
              handleChange("linkedin", e.target.value)
            }
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
          />

          <input
            type="text"
            placeholder="GitHub"
            value={resumeData.personal.github}
            onChange={(e) =>
              handleChange("github", e.target.value)
            }
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
          />

          <div>

            <label className="block mb-2 font-medium">
              Upload Profile Photo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full border p-3 rounded-xl"
            />

          </div>

        </div>

      )}

    </div>
  );
}

export default PersonalForm;