import React, { useState, useMemo } from "react";
import "./india-svg-map.css";

/**
 * IndiaSVGMap props:
 *  - data: [{ id, name, doses }, ...]
 *  - onHoverState: fn(state|null)
 *  - hoveredStateId: string|null
 */
export default function IndiaSVGMap({ data = [], onHoverState = () => {}, hoveredStateId = null }) {
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, text: "" });

  // map by id
  const byId = useMemo(() => {
    const m = {};
    data.forEach((d) => (m[d.id] = d));
    return m;
  }, [data]);

  const doses = data.map((d) => d.doses ?? 0);
  const min = Math.min(...doses);
  const max = Math.max(...doses);

  const colorFor = (id) => {
    const v = byId[id]?.doses ?? null;
    if (v == null) return "#eee";
    const t = (v - min) / ((max - min) || 1);
    const r = Math.round(220 - 140 * t);
    const g = Math.round(245 - 65 * t);
    const b = Math.round(255 - 150 * t);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleEnter = (evt, id) => {
    const s = byId[id] || { id, name: id, doses: 0 };
    onHoverState(s);
    const rect = evt.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      x: rect.x + rect.width / 2,
      y: rect.y,
      text: `${s.name} — ${s.doses?.toLocaleString() ?? "0"}`
    });
  };

  const handleMove = (evt) => {
    if (!tooltip.visible) return;
    setTooltip((t) => ({ ...t, x: evt.clientX + 12, y: evt.clientY - 12 }));
  };

  const handleLeave = () => {
    onHoverState(null);
    setTooltip({ visible: false, x: 0, y: 0, text: "" });
  };

  return (
    <div className="india-svg-map-container" onMouseMove={handleMove}>
      <svg viewBox="0 0 800 900" className="india-svg" role="img" aria-label="India vaccination map">
        <defs>
          <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#dff6ff" />
            <stop offset="50%" stopColor="#7fc9ff" />
            <stop offset="100%" stopColor="#185aa5" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="800" height="900" fill="url(#mapGrad)" opacity="0.06" />

        {/* Demo inline shapes (IDs must match data.id) */}
        <path id="MH" d="M230 420 L300 430 L320 500 L260 520 L220 480 Z"
          fill={colorFor("MH")}
          className={`state ${hoveredStateId === "MH" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "MH")}
          onFocus={(e) => handleEnter(e, "MH")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="KA" d="M290 520 L340 530 L360 580 L310 590 L285 560 Z"
          fill={colorFor("KA")}
          className={`state ${hoveredStateId === "KA" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "KA")}
          onFocus={(e) => handleEnter(e, "KA")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="TN" d="M360 620 L380 660 L340 680 L320 640 Z"
          fill={colorFor("TN")}
          className={`state ${hoveredStateId === "TN" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "TN")}
          onFocus={(e) => handleEnter(e, "TN")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="KL" d="M300 680 L310 720 L290 730 L270 700 Z"
          fill={colorFor("KL")}
          className={`state ${hoveredStateId === "KL" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "KL")}
          onFocus={(e) => handleEnter(e, "KL")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="GJ" d="M140 260 L190 250 L210 300 L150 320 Z"
          fill={colorFor("GJ")}
          className={`state ${hoveredStateId === "GJ" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "GJ")}
          onFocus={(e) => handleEnter(e, "GJ")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="RJ" d="M190 200 L240 180 L270 230 L210 260 Z"
          fill={colorFor("RJ")}
          className={`state ${hoveredStateId === "RJ" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "RJ")}
          onFocus={(e) => handleEnter(e, "RJ")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="UP" d="M360 200 L420 210 L430 260 L380 270 L350 240 Z"
          fill={colorFor("UP")}
          className={`state ${hoveredStateId === "UP" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "UP")}
          onFocus={(e) => handleEnter(e, "UP")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="WB" d="M480 260 L520 270 L530 320 L490 330 L470 290 Z"
          fill={colorFor("WB")}
          className={`state ${hoveredStateId === "WB" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "WB")}
          onFocus={(e) => handleEnter(e, "WB")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="BR" d="M520 230 L560 240 L570 280 L530 300 L500 260 Z"
          fill={colorFor("BR")}
          className={`state ${hoveredStateId === "BR" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "BR")}
          onFocus={(e) => handleEnter(e, "BR")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />

        <path id="DL" d="M410 140 L430 150 L420 170 L400 160 Z"
          fill={colorFor("DL")}
          className={`state ${hoveredStateId === "DL" ? "hovered" : ""}`}
          tabIndex="0"
          onMouseEnter={(e) => handleEnter(e, "DL")}
          onFocus={(e) => handleEnter(e, "DL")}
          onMouseLeave={handleLeave}
          onBlur={handleLeave}
        />
      </svg>

      {tooltip.visible && (
        <div
          className="svg-tooltip"
          style={{ left: tooltip.x + "px", top: tooltip.y + "px" }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
}
