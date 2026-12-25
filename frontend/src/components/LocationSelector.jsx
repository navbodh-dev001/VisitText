
import React, { useState } from "react";
import locationData from "../data/Data";

const OTHER = "__OTHER__";

export default function LocationSelector({ onContinue }) {
  const [selectedState, setSelectedState] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("");

  // Custom options for current session
  const [customStates, setCustomStates] = useState([]);
  const [customDivisions, setCustomDivisions] = useState({});
  const [customAreas, setCustomAreas] = useState({});
  const [customAgents, setCustomAgents] = useState({});

  // Popup states
  const [modalField, setModalField] = useState("");
  const [manualValue, setManualValue] = useState("");

  // ==============================
  // STATES
  // ==============================

  const states = [
    ...new Set([
      ...Object.keys(locationData),
      ...customStates,
    ]),
  ];

  // ==============================
  // DIVISIONS
  // ==============================

  const divisions = selectedState
    ? [
        ...new Set([
          ...Object.keys(locationData[selectedState] || {}),
          ...(customDivisions[selectedState] || []),
        ]),
      ]
    : [];

  // ==============================
  // AREAS
  // ==============================

  const areaKey = `${selectedState}-${selectedDivision}`;

  const areas =
    selectedState && selectedDivision
      ? [
          ...new Set([
            ...(locationData[selectedState]?.[selectedDivision]?.areas || []),
            ...(customAreas[areaKey] || []),
          ]),
        ]
      : [];

  // ==============================
  // AGENTS
  // ==============================

  // Agents depend on Division, not Area.

  const agents =
    selectedState && selectedDivision
      ? [
          ...new Set([
            ...(locationData[selectedState]?.[selectedDivision]?.agents || []),
            ...(customAgents[areaKey] || []),
          ]),
        ]
      : [];

  // ==============================
  // HANDLE DROPDOWN CHANGES
  // ==============================

  const handleChange = (field, value) => {
    if (value === OTHER) {
      setModalField(field);
      setManualValue("");
      return;
    }

    if (field === "state") {
      setSelectedState(value);
      setSelectedDivision("");
      setSelectedArea("");
      setSelectedAgent("");
    }

    if (field === "division") {
      setSelectedDivision(value);
      setSelectedArea("");
      setSelectedAgent("");
    }

    if (field === "area") {
      setSelectedArea(value);
      setSelectedAgent("");
    }

    if (field === "agent") {
      setSelectedAgent(value);
    }
  };

  // ==============================
  // SAVE MANUAL VALUE
  // ==============================

  const handleManualSave = () => {
    const value = manualValue.trim();

    if (!value) {
      alert("Please enter a valid name.");
      return;
    }

    if (modalField === "state") {
      setCustomStates((prev) => [
        ...new Set([...prev, value]),
      ]);

      setSelectedState(value);
      setSelectedDivision("");
      setSelectedArea("");
      setSelectedAgent("");
    }

    if (modalField === "division") {
      setCustomDivisions((prev) => ({
        ...prev,
        [selectedState]: [
          ...new Set([
            ...(prev[selectedState] || []),
            value,
          ]),
        ],
      }));

      setSelectedDivision(value);
      setSelectedArea("");
      setSelectedAgent("");
    }

    if (modalField === "area") {
      setCustomAreas((prev) => ({
        ...prev,
        [areaKey]: [
          ...new Set([
            ...(prev[areaKey] || []),
            value,
          ]),
        ],
      }));

      setSelectedArea(value);
      // Preserve selected agent.
    }

    if (modalField === "agent") {
      setCustomAgents((prev) => ({
        ...prev,
        [areaKey]: [
          ...new Set([
            ...(prev[areaKey] || []),
            value,
          ]),
        ],
      }));

      setSelectedAgent(value);
    }

    setModalField("");
    setManualValue("");
  };

  // ==============================
  // CONTINUE
  // ==============================

  const handleContinue = (schoolType) => {
    if (
      !selectedState ||
      !selectedDivision ||
      !selectedArea ||
      !selectedAgent
    ) {
      alert("Please select State, Division, Area and Agent.");
      return;
    }

    onContinue({
      state: selectedState,
      division: selectedDivision,
      area: selectedArea,
      agent: selectedAgent,
      schoolType,
    });
  };

  // ==============================
  // SELECT STYLE
  // ==============================

  const selectStyle =
    "w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 text-lg font-bold";

  const renderOptions = (options) => (
    <>
      {options.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
      <option value={OTHER}>Other</option>
    </>
  );

  const fieldLabels = {
    state: "State Name",
    division: "Division Name",
    area: "Area Name",
    agent: "Agent Name",
  };

  // ==============================
  // UI
  // ==============================

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* HEADER */}

        <div className="bg-linear-to-r from-slate-900 via-blue-900 to-indigo-900 px-10 py-8 text-white">

          <h1 className="text-2xl font-bold">
            School Book Distribution CRM
          </h1>

          <p className="mt-2 text-xl font-bold text-center text-white">
            Select State, Division, Area and Agent
          </p>

        </div>

        {/* CONTENT */}

        <div className="p-6">

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

            {/* STATE */}

            <div>
              <label className="mb-2 block font-bold text-2xl text-black">
                State :
              </label>

              <select
                value={selectedState}
                onChange={(e) =>
                  handleChange("state", e.target.value)
                }
                className={selectStyle}
              >
                <option value="">Select State</option>
                {renderOptions(states)}
              </select>
            </div>

            {/* DIVISION */}

            <div>
              <label className="mb-2 block font-bold text-2xl text-black">
                Division :
              </label>

              <select
                value={selectedDivision}
                onChange={(e) =>
                  handleChange("division", e.target.value)
                }
                disabled={!selectedState}
                className={selectStyle}
              >
                <option value="">Select Division</option>
                {renderOptions(divisions)}
              </select>
            </div>

            {/* AREA */}

            <div>
              <label className="mb-2 block font-bold text-2xl text-black">
                Area :
              </label>

              <select
                value={selectedArea}
                onChange={(e) =>
                  handleChange("area", e.target.value)
                }
                disabled={!selectedDivision}
                className={selectStyle}
              >
                <option value="">Select Area</option>
                {renderOptions(areas)}
              </select>
            </div>

            {/* AGENT */}

            <div>
              <label className="mb-2 block font-bold text-2xl text-black">
                Agent :
              </label>

              <select
                value={selectedAgent}
                onChange={(e) =>
                  handleChange("agent", e.target.value)
                }
                disabled={!selectedArea}
                className={selectStyle}
              >
                <option value="">Select Agent</option>
                {renderOptions(agents)}
              </select>
            </div>

          </div>

          {/* SELECTED LOCATION */}

          {selectedState &&
            selectedDivision &&
            selectedArea &&
            selectedAgent && (

              <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">

                <p className="font-bold text-xl text-black">
                  Selected Location
                </p>

                <p className="mt-2 text-lg font-bold text-slate-800">
                  {selectedState} / {selectedDivision} / {selectedArea}
                </p>

                <p className="mt-1 font-semibold text-indigo-600">
                  Agent: {selectedAgent}
                </p>

              </div>
            )}

          {/* CONTINUE BUTTONS */}

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">

            <button
              onClick={() => handleContinue("Secondary")}
              disabled={
                !selectedState ||
                !selectedDivision ||
                !selectedArea ||
                !selectedAgent
              }
              className="rounded-xl bg-blue-600 p-6 font-bold text-white disabled:opacity-40"
            >
              Secondary (Class 9 & 10)
            </button>

            <button
              onClick={() => handleContinue("Higher Secondary")}
              disabled={
                !selectedState ||
                !selectedDivision ||
                !selectedArea ||
                !selectedAgent
              }
              className="rounded-xl bg-green-600 p-6 font-bold text-white disabled:opacity-40"
            >
              Higher Secondary (Class 11 & 12)
            </button>

          </div>

        </div>
      </div>

      {/* MANUAL ENTRY POPUP */}

      {modalField && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">

            <h2 className="mb-2 text-2xl font-bold text-slate-900">
              Enter {fieldLabels[modalField]}
            </h2>

            <p className="mb-5 text-lg text-black">
              Please enter the {modalField} manually.
            </p>

            <input
              type="text"
              autoFocus
              value={manualValue}
              onChange={(e) =>
                setManualValue(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleManualSave();
                }

                if (e.key === "Escape") {
                  setModalField("");
                  setManualValue("");
                }
              }}
              placeholder={`Enter ${fieldLabels[modalField]}`}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-semibold outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />

            <div className="mt-6 flex justify-end gap-3">

              <button
                onClick={() => {
                  setModalField("");
                  setManualValue("");
                }}
                className="rounded-xl border border-slate-300 px-5 py-3 font-bold text-black hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={handleManualSave}
                disabled={!manualValue.trim()}
                className="rounded-xl  px-6 py-3 font-bold text-black  disabled:opacity-40"
              >
                Save
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
