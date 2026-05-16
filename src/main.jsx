import React, { useMemo, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
const modules = [
  {
    id: "core",
    icon: "💧",
    title: "1. Thesis Core Story",
    time: "35 min",
    level: "Must memorize",
    color: "#38bdf8",
    summary:
      "Your thesis develops an IoT-Based Smart Pipeline Monitoring System for As-Is/Balayong Waterworks and Sanitation Association Inc. The defense story is simple: ABWSAI experiences leaks, reduced pressure, and service interruptions. Your system uses ESP32-based monitoring nodes with flow sensors, Firebase, alert notifications, and a web dashboard to detect abnormal flow and help operators respond faster.",
    read: [
      "Problem: water distribution systems are difficult to monitor manually, especially when leaks are underground or in wide barangay networks. Undetected leaks create water loss, lower pressure, increased repair cost, and intermittent service.",
      "Local setting: ABWSAI serves Barangays As-Is and Balayong in Bauan, Batangas, with around 2,265 active consumers as of April 2025. This makes the system socially relevant because a small operational problem can affect many households.",
      "Proposed solution: a Smart Water Management System using IoT. It monitors flow and pressure, detects anomalies, locates possible leaks by node zones, sends alerts, and shows data through a web interface.",
      "Main contribution: not just sensor reading. The contribution is the integration of low-cost hardware, cloud database, automated alerting, dashboard visualization, and offline/synchronization behavior for low-connectivity areas.",
    ],
    defend:
      "We developed an IoT-based pipeline monitoring system for ABWSAI to support real-time monitoring, leak detection, alerting, and dashboard-based decision making. The system addresses delayed leak detection and manual monitoring by comparing flow sensor readings across monitoring nodes and notifying personnel when abnormal conditions occur.",
  },
  {
    id: "objectives",
    icon: "🎯",
    title: "2. Objectives & Scope",
    time: "30 min",
    level: "Panel favorite",
    color: "#a78bfa",
    summary:
      "The main objective is to develop a system that supports real-time data collection, accurate leak detection, automated alerts, and reliable water distribution monitoring. Your specific objectives are design/development, testing, and evaluation.",
    read: [
      "Design and develop: detect and locate pipeline leaks on a map by node zones; monitor flow and pressure in real time; implement automated alerts; develop a web-based interface.",
      "Test: reliability of leak detection and location mapping; accuracy of flow and pressure readings; reliability of alerts; dashboard functionality.",
      "Evaluate: functionality, usability, reliability, performance, and supportability.",
      "Scope: focused on monitoring and alerting for pipeline issues, not fully replacing maintenance teams, not guaranteeing exact underground leak repair location, and not solving all water quality problems.",
    ],
    defend:
      "Our scope is monitoring support. The system detects abnormal flow behavior and identifies the affected node zone so ABWSAI personnel can respond faster. It does not physically repair leaks; it improves awareness, response time, and decision support.",
  },
  {
    id: "framework",
    icon: "🧠",
    title: "3. Conceptual Framework",
    time: "35 min",
    level: "Explain diagram well",
    color: "#22c55e",
    summary:
      "Your conceptual framework has four phases: Conceptualization, Development, Simulation, and Evaluation. A panel may ask you to explain how this guided your system.",
    read: [
      "Conceptualization: identify delayed leak detection, lack of real-time monitoring, and limited access to operational data. Establish goals: real-time leak detection, map visualization, alerts, and web access.",
      "Development: build the actual components: flow sensors, ESP32 microcontrollers, alert notification system, Firebase integration, and web dashboard.",
      "Simulation: test leak detection, sensor response, alert reliability, and dashboard functionality under controlled abnormal flow conditions.",
      "Evaluation: judge the system using quality criteria such as functionality, usability, reliability, performance, and supportability.",
    ],
    defend:
      "The framework ensured that our project moved from problem identification to actual system creation, then testing, then evaluation. It connects the problem of delayed leak response to the technical solution of sensors, cloud processing, alerts, and dashboard visualization.",
  },
  {
    id: "methodology",
    icon: "🧪",
    title: "4. Methodology",
    time: "40 min",
    level: "High risk questions",
    color: "#f59e0b",
    summary:
      "Your methodology uses Applied Developmental Research with a quantitative experimental approach. That means you built a practical system and tested it through measurable trials.",
    read: [
      "Applied research: because the goal is a practical solution to a real ABWSAI problem.",
      "Developmental research: because you designed and refined a technological artifact: the IoT monitoring system.",
      "Quantitative experimental approach: because tests used measurable outputs such as flow readings, alert success, dashboard update time, and anomaly detection results.",
      "Stages: Pre-Design, Design, Implementation and Evaluation. Pre-design selected requirements and components. Design integrated hardware/software. Implementation tested the system in realistic conditions.",
    ],
    defend:
      "We used Applied Developmental Research because the project creates a working technological solution for a real water utility problem. We also used quantitative experimental testing because system performance can be measured using sensor readings, alert delivery, and dashboard behavior.",
  },
  {
    id: "hardware",
    icon: "⚙️",
    title: "5. Hardware Mastery",
    time: "45 min",
    level: "Must know components",
    color: "#fb7185",
    summary:
      "The core hardware components are ESP32, YF-B7 flow sensors, MT3608 boost converter, TP4056 charging module, 18650 batteries, and solar panel backup.",
    read: [
      "ESP32: selected because it has built-in Wi-Fi/Bluetooth, enough processing power, GPIO pins, and good compatibility for IoT. It is the central processing unit.",
      "YF-B7 Flow Sensor: selected as primary flow sensor because it scored highest in cost, accessibility, availability, and compatibility. It produces pulse signals proportional to water flow.",
      "Two flow sensors per node: one can represent inlet flow and the other outlet flow. If the difference becomes significant, the system flags a possible leak or abnormal condition.",
      "MT3608 Boost Converter: steps up voltage so the system receives stable operating voltage.",
      "TP4056 Charging Module: manages charging/protection of lithium-ion batteries.",
      "18650 Batteries + Solar Panel: allow independent and continuous operation where mains electricity may be unstable.",
    ],
    defend:
      "The ESP32 acts as the brain of each node. The YF-B7 sensors measure flow. The system compares sensor readings to detect abnormal flow differences. The solar-powered battery subsystem supports continuous operation in barangay environments where power stability may be a concern.",
  },
  {
    id: "software",
    icon: "🖥️",
    title: "6. Software & Data Flow",
    time: "45 min",
    level: "Explain architecture",
    color: "#06b6d4",
    summary:
      "Software uses ESP32 firmware in C++ through Arduino IDE, Firebase Realtime Database, Firebase Cloud Functions in Node.js, and a web dashboard built with HTML/CSS/JavaScript.",
    read: [
      "ESP32 firmware: reads sensor pulses, computes flow, checks anomaly threshold, sends data through Wi-Fi.",
      "Firebase Realtime Database: central storage for live and historical sensor readings. It allows dashboard updates and record retrieval.",
      "Firebase Cloud Functions: processes abnormal data events and triggers SMS/email notifications.",
      "Web dashboard: displays live sensor data, anomaly status, alert history, logs, map markers, and acknowledgment actions.",
      "Offline behavior: during temporary connectivity loss, data/events can be buffered locally and synchronized when connection returns.",
    ],
    defend:
      "The data flow starts at the flow sensors, then goes to the ESP32 for processing. The ESP32 sends readings to Firebase. The dashboard reads from Firebase and displays live data. When abnormal readings are detected, Cloud Functions trigger alerts and records are logged for monitoring.",
  },
  {
    id: "algorithm",
    icon: "📈",
    title: "7. Leak Detection Logic",
    time: "35 min",
    level: "Very important",
    color: "#84cc16",
    summary:
      "The main detection idea is comparing flow readings. If inlet and outlet flow differ beyond a threshold, the system treats it as an anomaly.",
    read: [
      "Normal condition: Flow Meter 1 and Flow Meter 2 readings are close or within acceptable threshold. No alert.",
      "Leak/anomaly condition: there is a significant flow differential between the two sensors. This can indicate water loss, restriction, or leakage between monitored points.",
      "Node localization: because each event is tied to a specific monitoring node, the dashboard can show the affected node zone on the map.",
      "Pressure can support interpretation: pressure drop can strengthen the suspicion of leak or abnormal pipeline behavior.",
    ],
    defend:
      "The system does not magically “see” the underground leak. It detects abnormal flow behavior. By associating the abnormal reading with a specific node, the system narrows the suspected area to a node zone, helping personnel inspect faster.",
  },
  {
    id: "testing",
    icon: "✅",
    title: "8. Testing Results",
    time: "45 min",
    level: "Evidence section",
    color: "#10b981",
    summary:
      "Functionality tests showed successful flow anomaly detection across five ESP32 nodes. Dashboard tests confirmed desktop/mobile viewing, alert indicators, acknowledgment, filtering, history logs, login rejection, and cached display during Firebase disconnection.",
    read: [
      "Flow sensor testing: 10 trials were conducted. Trials 1–5 were normal flow and confirmed stable readings with no false anomalies. Trials 6–10 simulated leaks using flow restriction between FM1 and FM2. All five nodes detected the anomaly and triggered alerts.",
      "Alert testing: alerts worked with Wi-Fi, intermittent connectivity, restored connectivity, and high traffic. One offline/no-internet case initially failed due to SIM reinsertion/configuration issue, then adjustments fixed the alert flow.",
      "Web dashboard testing: live flow data displayed on desktop/mobile, updated every 5 seconds, showed red alert indicators, displayed node ID and flow differential, logged acknowledgments, filtered flow records, rejected invalid login, and displayed cached data/connectivity warning when Firebase was disconnected.",
      "Interpretation: the system met the expected functionality for detecting simulated abnormal conditions, notifying personnel, and presenting useful monitoring data.",
    ],
    defend:
      "The tests support that the system can detect simulated flow anomalies, trigger alerts, update the dashboard, and maintain useful monitoring behavior even under unstable connectivity scenarios. The important defense point is that the results validate the objectives through measurable trials.",
  },
  {
    id: "evaluation",
    icon: "📋",
    title: "9. ISO/IEC 9126 Evaluation",
    time: "30 min",
    level: "Common panel question",
    color: "#e879f9",
    summary:
      "Your study uses ISO/IEC 9126 as software quality evaluation basis. In your paper, you focus on functionality, usability, reliability, performance, and supportability.",
    read: [
      "Functionality: Does the system do what it is supposed to do? Detect anomalies, show live readings, send alerts, record logs.",
      "Usability: Can ABWSAI personnel use the dashboard easily? Can they read live data, acknowledge alerts, and view logs?",
      "Reliability: Does the system continue to work under normal and unstable conditions? Can it avoid false readings and synchronize after reconnecting?",
      "Performance: How fast does data update? How responsive are alerts? Does the dashboard update frequently enough?",
      "Supportability: Can the system be maintained, updated, expanded, or repaired? Are components accessible and affordable?",
    ],
    defend:
      "We used ISO/IEC 9126 because it gives structured software quality criteria. It allowed us to evaluate not only whether the system works, but also whether it is usable, reliable, responsive, and maintainable for future improvement.",
  },
  {
    id: "weaknesses",
    icon: "🛡️",
    title: "10. Limitations & Defense Strategy",
    time: "35 min",
    level: "Protect yourself",
    color: "#ef4444",
    summary:
      "Panelists may attack limitations. Your best answer is honest but confident: the system is a monitoring and decision-support tool, and future improvements can increase precision and resilience.",
    read: [
      "Possible limitation: exact leak location. Answer: the system localizes by node zone, not exact pipe crack coordinates. This is realistic and useful because it narrows inspection area.",
      "Possible limitation: internet dependency. Answer: the system uses Firebase for cloud monitoring but considers intermittent connectivity through local buffering/synchronization and SMS alert strategy.",
      "Possible limitation: sensor accuracy. Answer: calibration and threshold tuning are required. The project used controlled tests to verify behavior, but future work can improve accuracy with pressure sensors, more nodes, and AI prediction.",
      "Possible limitation: environmental durability. Answer: protective casing and component selection address barangay deployment, but long-term field testing is recommended.",
      "Possible limitation: security. Answer: Firebase authentication and access control can be strengthened in future versions.",
    ],
    defend:
      "Our system is not presented as a perfect replacement for physical inspection. It is a low-cost monitoring layer that improves early detection, alerting, and response. Its limitations are acknowledged, and they lead directly to future improvements such as more sensors, stronger communication redundancy, predictive analytics, and enhanced security.",
  },
];
const questions = [
  [
    "What is your thesis about?",
    "It is about developing an IoT-Based Smart Pipeline Monitoring System for ABWSAI that uses ESP32 monitoring nodes, flow sensors, Firebase, automated alerts, and a web dashboard to detect abnormal flow conditions and support faster response to possible leaks.",
  ],
  [
    "Why did you choose this topic?",
    "Because ABWSAI faces practical issues such as waterline/mainline leaks, reduced pressure, and intermittent service. A smart monitoring system can reduce delayed detection and help water utility personnel respond more efficiently.",
  ],
  [
    "What is the main problem you are solving?",
    "Delayed or undetected pipeline leaks and lack of real-time monitoring in the water distribution system. These cause water loss, pressure reduction, service interruption, and inefficient maintenance response.",
  ],
  [
    "What is your main objective?",
    "To develop an IoT-based water pipeline monitoring system for real-time data collection, leak/anomaly detection, automated alerts, and reliable monitoring to improve operational efficiency and minimize water loss.",
  ],
  [
    "Why ESP32?",
    "ESP32 was selected because it has built-in Wi-Fi/Bluetooth, enough GPIO pins, good processing capability, compatibility with sensors, low power operation, and strong suitability for IoT applications.",
  ],
  [
    "Why YF-B7 flow sensor?",
    "It was selected because it scored highest in the component assessment for cost, accessibility, availability, and compatibility. It can generate pulse signals proportional to water flow, which the ESP32 can process.",
  ],
  [
    "How does your system detect leaks?",
    "It compares flow readings between two flow meters in a node. If the flow difference exceeds a predefined threshold, the ESP32 flags an anomaly and triggers dashboard and notification alerts.",
  ],
  [
    "Does it locate the exact leak?",
    "It identifies the affected node zone rather than the exact crack location. This still helps personnel narrow the inspection area and respond faster.",
  ],
  [
    "What database did you use?",
    "Firebase Realtime Database, because it supports real-time synchronization of sensor readings and easy integration with web dashboards and cloud functions.",
  ],
  [
    "How does the alert system work?",
    "When abnormal readings are detected, the system updates Firebase and triggers notification logic through Firebase Cloud Functions, sending alerts through email/SMS and displaying them on the dashboard.",
  ],
  [
    "What happens if the internet is unstable?",
    "The design accounts for intermittent connectivity by allowing local event buffering and synchronization once connection is restored, so monitoring records are not immediately lost.",
  ],
  [
    "What methodology did you use?",
    "Applied Developmental Research with a quantitative experimental approach. We developed a working system and tested measurable performance such as detection, alerting, and dashboard behavior.",
  ],
  [
    "Why is it applied developmental research?",
    "It is applied because it addresses a real water utility problem, and developmental because it creates and refines a technological artifact: the IoT pipeline monitoring system.",
  ],
  [
    "What were your testing conditions?",
    "The system was tested under normal pipeline flow and simulated leak/anomaly conditions, including dashboard functionality and alert delivery under connectivity scenarios.",
  ],
  [
    "What were your flow sensor test results?",
    "Normal trials showed stable readings without false anomaly detection. Simulated leak trials across five nodes detected flow differentials and triggered alerts, resulting in successful functionality validation.",
  ],
  [
    "What dashboard features were tested?",
    "Live data display, mobile responsiveness, alert indicator, alert acknowledgment, history logs, date filtering, login rejection, and cached display/connectivity warning during Firebase disconnection.",
  ],
  [
    "What evaluation model did you use?",
    "ISO/IEC 9126 software quality model, focusing on functionality, usability, reliability, performance, and supportability.",
  ],
  [
    "Why ISO/IEC 9126?",
    "Because it provides a structured quality framework to evaluate whether the software works, is usable, reliable, efficient, maintainable, and suitable for users.",
  ],
  [
    "What is the biggest limitation?",
    "The system localizes by node zone, not exact leak coordinates. It also needs calibration, long-term environmental testing, and stronger redundancy/security in future versions.",
  ],
  [
    "What is your strongest contribution?",
    "The integration of low-cost IoT nodes, real-time cloud monitoring, anomaly detection, automated alerts, dashboard visualization, and barangay-suitable deployment considerations.",
  ],
  [
    "How is your system different from manual inspection?",
    "Manual inspection is reactive and may detect leaks only after visible symptoms. Our system continuously monitors flow data and flags abnormal behavior earlier.",
  ],
  [
    "Can your system prevent leaks?",
    "It cannot physically prevent pipe damage, but it can detect abnormalities early and notify personnel so response time and water loss can be reduced.",
  ],
  [
    "What future improvements do you recommend?",
    "Predictive analytics, LoRa/GSM redundancy, more pressure sensors, stronger security rules, improved casing, longer field testing, and exact geolocation enhancements.",
  ],
  [
    "What will you say if the panel asks if this is scalable?",
    "It is scalable because additional nodes can be deployed in more pipeline zones. Firebase and dashboard structure can support more sensor records, though database rules and communication infrastructure must be optimized as scale increases.",
  ],
  [
    "Explain the system in one sentence.",
    "It is a low-cost IoT monitoring system that uses ESP32 nodes and flow sensors to detect abnormal pipeline flow, send alerts, and visualize possible leak zones through a web dashboard.",
  ],
];
function useLocal(key, init) {
  const [v, setV] = useState(
    () => JSON.parse(localStorage.getItem(key) || "null") ?? init,
  );
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);
  return [v, setV];
}
function App() {
  const [tab, setTab] = useState("dashboard");
  const [done, setDone] = useLocal("done", {});
  const [quiz, setQuiz] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [filter, setFilter] = useState("all");
  const [minutes, setMinutes] = useLocal("minutes", 0);
  useEffect(() => {
    const id = setInterval(() => setMinutes((m) => m + 1), 60000);
    return () => clearInterval(id);
  }, []);
  const pct = Math.round((Object.keys(done).length / modules.length) * 100);
  const current = modules.find((m) => m.id === tab) || modules[0];
  const list =
    filter === "all"
      ? modules
      : modules.filter((m) => m.level.toLowerCase().includes(filter));
  return (
    <div className="app">
      <aside>
        <div className="brand">
          <div className="drop">💧</div>
          <div>
            <b>Defense Battle Lab</b>
            <span>IoT Pipeline Thesis Reviewer</span>
          </div>
        </div>
        <button
          onClick={() => setTab("dashboard")}
          className={tab === "dashboard" ? "active" : ""}
        >
          🏠 Mission Control
        </button>
        {modules.map((m) => (
          <button
            key={m.id}
            onClick={() => setTab(m.id)}
            className={tab === m.id ? "active" : ""}
          >
            {m.icon} {m.title}
          </button>
        ))}
        <button
          onClick={() => setTab("quiz")}
          className={tab === "quiz" ? "active" : ""}
        >
          ⚔️ Mock Panel Arena
        </button>
        <button
          onClick={() => setTab("five")}
          className={tab === "five" ? "active" : ""}
        >
          ⏱️ 5-Hour Plan
        </button>
      </aside>
      <main>
        <div className="top">
          <div>
            <h1>
              {tab === "dashboard"
                ? "Final Defense Mission Control"
                : tab === "quiz"
                  ? "Mock Panel Arena"
                  : tab === "five"
                    ? "5-Hour Realistic Study Plan"
                    : current.title}
            </h1>
            <p>
              Master your paper without getting bored. Read, quiz, flip cards,
              and practice defense answers.
            </p>
          </div>
          <div className="meter">
            <span>{pct}% complete</span>
            <div>
              <i style={{ width: pct + "%" }}></i>
            </div>
            <small>{minutes} min tracked in app</small>
          </div>
        </div>
        {tab === "dashboard" ? (
          <Dashboard
            setTab={setTab}
            pct={pct}
            done={done}
            setFilter={setFilter}
            filter={filter}
            list={list}
          />
        ) : tab === "quiz" ? (
          <Quiz
            quiz={quiz}
            setQuiz={setQuiz}
            flipped={flipped}
            setFlipped={setFlipped}
          />
        ) : tab === "five" ? (
          <FiveHour />
        ) : (
          <Module m={current} done={done} setDone={setDone} />
        )}
      </main>
    </div>
  );
}
function Dashboard({ setTab, pct, done, setFilter, filter, list }) {
  return (
    <>
      <section className="hero">
        <div>
          <div className="badge">🚨 Defense mode activated</div>
          <h2>Your thesis in one powerful story</h2>
          <p>
            ABWSAI has leak and monitoring problems. Your system creates
            low-cost IoT nodes using ESP32 + YF-B7 flow sensors, sends readings
            to Firebase, detects abnormal flow differences, alerts personnel,
            and visualizes leak zones on a web dashboard.
          </p>
          <button className="primary" onClick={() => setTab("core")}>
            Start studying →
          </button>
        </div>
        <div className="pipeline">
          <div className="node danger">
            Node 1<br />
            <b>Leak Alert</b>
          </div>
          <div className="pipe"></div>
          <div className="node">
            Node 2<br />
            <b>Normal</b>
          </div>
          <div className="pipe"></div>
          <div className="node warn">
            Node 3<br />
            <b>Pressure Drop</b>
          </div>
        </div>
      </section>
      <div className="cards">
        <Stat n="5" l="ESP32 Nodes" />
        <Stat n="10" l="Flow meters" />
        <Stat n="100%" l="Post-optimization functional success" />
        <Stat n="5 sec" l="Dashboard update interval" />
      </div>
      <div className="toolbar">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "chip on" : "chip"}
        >
          All
        </button>
        <button
          onClick={() => setFilter("must")}
          className={filter === "must" ? "chip on" : "chip"}
        >
          Must memorize
        </button>
        <button
          onClick={() => setFilter("panel")}
          className={filter === "panel" ? "chip on" : "chip"}
        >
          Panel favorite
        </button>
        <button
          onClick={() => setFilter("high")}
          className={filter === "high" ? "chip on" : "chip"}
        >
          High risk
        </button>
      </div>
      <div className="grid">
        {list.map((m) => (
          <article
            className="moduleCard"
            onClick={() => setTab(m.id)}
            key={m.id}
            style={{ "--c": m.color }}
          >
            <div className="bigicon">{m.icon}</div>
            <h3>{m.title}</h3>
            <p>{m.summary}</p>
            <div className="row">
              <span>{m.time}</span>
              <b>{done[m.id] ? "✅ Done" : "Study"}</b>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
function Stat({ n, l }) {
  return (
    <div className="stat">
      <b>{n}</b>
      <span>{l}</span>
    </div>
  );
}
function Module({ m, done, setDone }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="lesson" style={{ "--c": m.color }}>
        <div className="lessonHead">
          <span>{m.icon}</span>
          <div>
            <h2>{m.title}</h2>
            <p>
              {m.level} • {m.time}
            </p>
          </div>
        </div>
        <div className="summary">
          <b>Core summary:</b> {m.summary}
        </div>
        <h3>Read this to learn your paper</h3>
        {m.read.map((r, i) => (
          <div className="accordion" key={i}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              Part {i + 1}: {r.slice(0, 60)}...{" "}
              <span>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p>{r}</p>}
          </div>
        ))}
        <div className="defend">
          <h3>Say this in defense</h3>
          <p>{m.defend}</p>
        </div>
        <button
          className="primary"
          onClick={() => setDone({ ...done, [m.id]: !done[m.id] })}
        >
          {done[m.id] ? "Mark as not done" : "Mark this module done ✅"}
        </button>
      </section>
    </>
  );
}
function Quiz({ quiz, setQuiz, flipped, setFlipped }) {
  const q = questions[quiz];
  return (
    <section className="arena">
      <div className="panelist">👨‍🏫 Panelist asks:</div>
      <div
        className={"flash " + (flipped ? "flip" : "")}
        onClick={() => setFlipped(!flipped)}
      >
        <div>
          <h2>{q[0]}</h2>
          <p>Click card to reveal strong answer</p>
        </div>
        <div>
          <h2>Strong answer</h2>
          <p>{q[1]}</p>
        </div>
      </div>
      <div className="quizBtns">
        <button
          onClick={() => {
            setQuiz(Math.max(0, quiz - 1));
            setFlipped(false);
          }}
        >
          ← Previous
        </button>
        <span>
          {quiz + 1}/{questions.length}
        </span>
        <button
          onClick={() => {
            setQuiz((quiz + 1) % questions.length);
            setFlipped(false);
          }}
        >
          Next →
        </button>
      </div>
      <div className="rapid">
        <h3>Rapid-fire drill</h3>
        {questions.slice(0, 10).map((x, i) => (
          <button
            key={i}
            onClick={() => {
              setQuiz(i);
              setFlipped(false);
            }}
          >
            {x[0]}
          </button>
        ))}
      </div>
    </section>
  );
}
function FiveHour() {
  const blocks = [
    [
      "0:00–0:35",
      "Core story + objectives",
      "Be able to explain the thesis in 30 seconds, 1 minute, and 3 minutes.",
    ],
    [
      "0:35–1:20",
      "Hardware and software",
      "Memorize ESP32, YF-B7, MT3608, TP4056, Firebase, dashboard, Cloud Functions.",
    ],
    [
      "1:20–2:00",
      "Methodology and conceptual framework",
      "Practice Applied Developmental Research, quantitative testing, and the four framework phases.",
    ],
    [
      "2:00–2:45",
      "Testing and results",
      "Master flow sensor trials, alert tests, dashboard tests, failure then optimization story.",
    ],
    [
      "2:45–3:25",
      "ISO evaluation + limitations",
      "Study functionality, usability, reliability, performance, supportability. Prepare honest limitation answers.",
    ],
    [
      "3:25–4:20",
      "Mock panel arena",
      "Answer at least 25 questions out loud. Repeat weak answers.",
    ],
    [
      "4:20–5:00",
      "Final defense script",
      "Practice opening, system explanation, results defense, and closing confidence statement.",
    ],
  ];
  return (
    <section className="timeline">
      {blocks.map((b, i) => (
        <div className="timeblock" key={i}>
          <b>{b[0]}</b>
          <h3>{b[1]}</h3>
          <p>{b[2]}</p>
        </div>
      ))}
      <div className="defend">
        <h3>Final opening script</h3>
        <p>
          Good day panelists. Our study is entitled IoT-Based Smart Pipeline
          Monitoring System for As-Is/Balayong Waterworks Sanitation Association
          Inc. The project addresses delayed leak detection and lack of
          real-time monitoring in the water distribution system. We designed a
          low-cost IoT solution using ESP32-based monitoring nodes, YF-B7 flow
          sensors, Firebase Realtime Database, automated alerts, and a web
          dashboard. The system detects abnormal flow differences, identifies
          the affected node zone, and alerts personnel so response can be faster
          and water loss can be minimized.
        </p>
      </div>
    </section>
  );
}
createRoot(document.getElementById("root")).render(<App />);
