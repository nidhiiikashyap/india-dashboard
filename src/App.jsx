import React, { useState, useMemo } from "react";
import IndiaSVGMap from "./components/IndiaSVGMap";
import VaxChart from "./components/VaxChart";
import { stateVaxData } from "./data";

export default function App() {
  const [hoveredState, setHoveredState] = useState(null);

  const byId = useMemo(() => {
    const m = {};
    stateVaxData.forEach((s) => (m[s.id] = s));
    return m;
  }, []);

  const chartData = stateVaxData.map((s) => ({
    state: s.name,
    doses: s.doses,
    id: s.id,
  }));

  const minDose = Math.min(...stateVaxData.map((s) => s.doses));
  const maxDose = Math.max(...stateVaxData.map((s) => s.doses));

  return (
    <div className="app">
      <header className="header">
        <h1>India Vaccination Dashboard</h1>
      </header>

      <main className="main">
        <section className="left card">
          <h2>India Map</h2>

          <IndiaSVGMap
            data={stateVaxData}
            onHoverState={(s) => setHoveredState(s)}
            hoveredStateId={hoveredState?.id ?? null}
          />

          <div
  className="legend"
  style={{
    marginTop: "1rem",
    width: "100%",
  }}
>
  <div
    className="legend-title"
    style={{
      fontWeight: "600",
      fontSize: "14px",
      marginBottom: "8px",
      color: "#111827",
    }}
  >
    Doses (gradient)
  </div>

  <div
    className="legend-gradient"
    style={{
      width: "100%",
      height: "14px",
      borderRadius: "6px",
      background:
        "linear-gradient(to right, #d1fae5 0%, #6ee7b7 40%, #10b981 70%, #047857 100%)",
      boxShadow: "inset 0 0 3px rgba(0,0,0,0.15)",
    }}
  ></div>

  <div
    className="legend-labels"
    style={{
      display: "flex",
      justifyContent: "space-between",
      marginTop: "6px",
      fontSize: "13px",
      color: "#374151",
    }}
  >
    <span>
      {Math.min(...stateVaxData.map((s) => s.doses)).toLocaleString()}
    </span>
    <span>
      {Math.max(...stateVaxData.map((s) => s.doses)).toLocaleString()}
    </span>
  </div>
</div>

        </section>

        
        <section className="right card">
          <h2>Chart</h2>
          <VaxChart data={chartData} highlightedId={hoveredState?.id ?? null} />
          <div className="hover-info">
            {hoveredState ? (
              <>
                <strong>{hoveredState.name}</strong>
                <div>{hoveredState.doses.toLocaleString()} doses</div>
              </>
            ) : (
              "Hover a state on the map"
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
