// App.jsx
import React, { useState } from "react";
// no CSS import here

const ARCHITECTURE_TYPES = [
  "Residential – Single-Family",
  "Residential – Multi-Family",
  "Mixed-Use",
  "Commercial – Office",
  "Commercial – Retail",
  "Commercial – High-Rise",
  "Industrial – Light",
  "Industrial – Heavy",
  "Warehouse & Logistics",
  "Institutional – Government",
  "Institutional – Civic",
  "Cultural – Museum / Gallery",
  "Educational – K-12",
  "Educational – Higher Education",
  "Healthcare – Hospital",
  "Healthcare – Clinic",
  "Hospitality – Hotel / Resort",
  "Hospitality – Restaurant",
  "Transportation – Airport",
  "Transportation – Rail / Bus",
  "Sports & Arenas",
  "Performing Arts",
  "Religious / Worship",
  "Urban Design / Masterplanning",
  "Landscape Architecture",
  "Interior Architecture",
  "Data Centers",
  "Labs & R&D Facilities",
];

const SAMPLE_PROJECTS = [
  {
    id: 1,
    name: "Harborview Residential Tower",
    type: "Residential – Multi-Family",
    city: "San Diego",
    status: "Concept Design",
    area: "32,500 m²",
    stage: "Concept → Massing options under review",
  },
  {
    id: 2,
    name: "North Campus Science Hub",
    type: "Educational – Higher Education",
    city: "Austin",
    status: "Design Development",
    area: "18,200 m²",
    stage: "DD → Lab planning & systems coordination",
  },
  {
    id: 3,
    name: "Skyline Mixed-Use Block",
    type: "Mixed-Use",
    city: "Vancouver",
    status: "Schematic Design",
    area: "27,400 m²",
    stage: "SD → Retail podium + residential tower testing",
  },
  {
    id: 4,
    name: "Civic Gateway Cultural Center",
    type: "Cultural – Museum / Gallery",
    city: "Denver",
    status: "Competition",
    area: "11,600 m²",
    stage: "Competition → Concept narrative & diagrams",
  },
];

const WORKFLOWS = [
  {
    id: 1,
    name: "Early-Stage Massing Generator",
    category: "Concept Design",
    status: "Ready",
  },
  {
    id: 2,
    name: "Residential Tower Layout Optimizer",
    category: "Space Planning",
    status: "Ready",
  },
  {
    id: 3,
    name: "Fire & Egress Compliance Check",
    category: "Code Compliance",
    status: "Ready",
  },
  {
    id: 4,
    name: "Energy & Envelope Simulation",
    category: "Simulation",
    status: "Running",
  },
  {
    id: 5,
    name: "Digital Twin Sync – As-Built Update",
    category: "Operations",
    status: "Scheduled",
  },
];

const PAGES = [
  { key: "dashboard", label: "Dashboard" },
  { key: "design", label: "Design Studio" },
  { key: "ai-tools", label: "AI Tools" },
  { key: "simulation", label: "Simulation" },
  { key: "documentation", label: "Documentation" },
  { key: "site-data", label: "Site & Data" },
  { key: "prefab", label: "Prefab & Manufacturing" },
  { key: "digital-twin", label: "Digital Twin" },
  { key: "projects", label: "Projects & Collaboration" },
  { key: "admin", label: "Admin & Settings" },
  { key: "legal", label: "Legal & Ownership" },
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedType, setSelectedType] = useState(ARCHITECTURE_TYPES[0]);
  const [aiPrompt, setAiPrompt] = useState(
    "Generate a 10-story mixed-use building with retail at grade and residential above."
  );
  const [designPhase, setDesignPhase] = useState("Schematic Design");

  return (
    <div className="app-root">
      <TopNav />

      <div className="layout-shell">
        <SideNav activePage={activePage} onChangePage={setActivePage} />

        <main className="layout-main">
          {activePage === "dashboard" && (
            <DashboardPage
              selectedType={selectedType}
              onChangeType={setSelectedType}
            />
          )}
          {activePage === "design" && (
            <DesignStudioPage
              selectedType={selectedType}
              onChangeType={setSelectedType}
              designPhase={designPhase}
              onChangePhase={setDesignPhase}
            />
          )}
          {activePage === "ai-tools" && (
            <AIToolsPage
              selectedType={selectedType}
              onChangeType={setSelectedType}
              aiPrompt={aiPrompt}
              onChangePrompt={setAiPrompt}
              designPhase={designPhase}
              onChangePhase={setDesignPhase}
            />
          )}
          {activePage === "simulation" && (
            <SimulationPage
              selectedType={selectedType}
              designPhase={designPhase}
            />
          )}
          {activePage === "documentation" && (
            <DocumentationPage designPhase={designPhase} />
          )}
          {activePage === "site-data" && <SiteDataPage />}
          {activePage === "prefab" && <PrefabPage />}
          {activePage === "digital-twin" && <DigitalTwinPage />}
          {activePage === "projects" && <ProjectsPage />}
          {activePage === "admin" && (
            <AdminSettingsPage
              selectedType={selectedType}
              onChangeType={setSelectedType}
            />
          )}
          {activePage === "legal" && <LegalPage />}
        </main>
      </div>

      <AppFooter />
    </div>
  );
}

/* ---------------- Top Navigation ---------------- */

function TopNav() {
  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <div className="brand-mark">AA</div>
        <div className="brand-text">
          <div className="brand-title">Architecture AI</div>
          <div className="brand-subtitle">
            Blueprint &amp; 3D Design Automation Suite
          </div>
        </div>
      </div>
      <div className="top-nav-right">
        <span className="nav-status-dot" />
        <span className="nav-status-text">
          Runtime stable • 34 layers • 900 workflows • Multi-tenant ready
        </span>
      </div>
    </header>
  );
}

/* ---------------- Sidebar ---------------- */

function SideNav({ activePage, onChangePage }) {
  return (
    <aside className="side-nav">
      <div className="side-nav-section-label">Workspaces</div>
      <nav className="side-nav-list">
        {PAGES.map((page) => (
          <button
            key={page.key}
            type="button"
            className={`side-nav-item ${
              activePage === page.key ? "side-nav-item-active" : ""
            }`}
            onClick={() => onChangePage(page.key)}
          >
            {page.label}
          </button>
        ))}
      </nav>

      <div className="side-nav-footnote">
        <div className="side-nav-footnote-title">End-to-end AEC stack</div>
        <p>
          Concept, zoning, massing, simulation, documentation, prefab,
          operations, and legal ownership — orchestrated inside a single
          AI-driven platform.
        </p>
      </div>
    </aside>
  );
}

/* ---------------- Dashboard Page ---------------- */

function DashboardPage({ selectedType, onChangeType }) {
  return (
    <section className="page">
      <PageHeader
        title="Architecture AI Control Center"
        description="A full-stack view of your practice: automation capacity, code and performance risk, typology focus, and project health in one place."
      />

      <div className="grid grid-4">
        <StatCard
          label="Architecture Layers"
          value={34}
          helper="From core monorepo to governance, resilience, billing, and digital twin."
        />
        <StatCard
          label="Active Modules"
          value={350}
          helper="Geometry kernels, AI engines, workflow services, and integration adapters online."
        />
        <StatCard
          label="Automation Workflows"
          value={900}
          helper="Design, code, simulation, documentation, manufacturing, and operations pipelines."
        />
        <StatCard
          label="Runtime Nodes"
          value={2000}
          helper="Docker microservices, workflow nodes, schemas, and connectors orchestrated across the stack."
        />
      </div>

      <div className="grid grid-3 dashboard-metrics">
        <CardSimple
          title="Practice Metrics"
          body={
            <>
              <MetricRow
                label="Active design phases"
                value="14 projects in SD/DD"
              />
              <MetricRow
                label="Compliance pass rate"
                value="87% first-pass on automated rule checks"
              />
              <MetricRow
                label="Simulation turnaround"
                value="7.4 minutes average per scenario"
              />
              <MetricRow
                label="Digital twin coverage"
                value="62% of built portfolio"
              />
            </>
          }
          footer="The platform is designed around decision-making metrics, not just pretty geometry."
        />
        <CardSimple
          title="Design Risk Snapshot"
          body={
            <>
              <MetricRow
                label="Code alerts"
                value="3 projects currently flagged"
              />
              <MetricRow
                label="Wind comfort risk"
                value="2 tall-building sites under review"
              />
              <MetricRow
                label="Energy target variance"
                value="±8% from baseline across live schemes"
              />
            </>
          }
          footer="Automated checks surface issues before they turn into RFIs, redesigns, or planning delays."
        />
        <CardSimple
          title="AI Utilization"
          body={
            <>
              <MetricRow
                label="AI layouts (24h)"
                value="76 floor levels generated"
              />
              <MetricRow
                label="Massing runs (7d)"
                value="214 alternative envelopes tested"
              />
              <MetricRow
                label="Code runs (30d)"
                value="392 compliance workflows executed"
              />
            </>
          }
          footer="The more the platform is used, the more your firm-specific logic is captured in reusable form."
        />
      </div>

      <div className="grid grid-2 dashboard-lower-grid">
        <div className="card">
          <div className="card-header">
            <h2>Architectural Typology Focus</h2>
            <p>
              Set the primary typology for current work. Architecture AI adjusts
              massing defaults, unit types, rules, and diagrams to match this
              focus.
            </p>
          </div>
          <div className="card-body">
            <label className="field-label">Primary Typology</label>
            <select
              className="select-field"
              value={selectedType}
              onChange={(e) => onChangeType(e.target.value)}
            >
              {ARCHITECTURE_TYPES.map((t) => (
                <option value={t} key={t}>
                  {t}
                </option>
              ))}
            </select>
            <p className="field-helper">
              Typology influences cores, grids, program mix, facade patterns,
              and the default simulation and compliance lenses for your designs.
            </p>
            <ul className="feature-list small">
              <li>
                Aligns the system to housing, labs, airports, arenas, etc.
              </li>
              <li>Loads typology-specific metrics into dashboard views.</li>
              <li>Controls which AI design templates are offered first.</li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Key Automation Workflows</h2>
            <p>
              High-value workflows that represent the backbone of an automated
              architectural practice.
            </p>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Workflow</th>
                  <th>Category</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {WORKFLOWS.map((wf) => (
                  <tr key={wf.id}>
                    <td>{wf.name}</td>
                    <td>{wf.category}</td>
                    <td>
                      <StatusPill status={wf.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="card-footer">
            In a live deployment, each workflow is fully inspectable and
            customizable — your internal standards encoded as reusable
            pipelines.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Design Studio Page ---------------- */

function DesignStudioPage({
  selectedType,
  onChangeType,
  designPhase,
  onChangePhase,
}) {
  const phases = [
    "Concept Design",
    "Schematic Design",
    "Design Development",
    "Construction Documents",
    "Construction Administration",
  ];

  return (
    <section className="page">
      <PageHeader
        title="Design Studio"
        description="The central working surface: 2D plans, 3D massing, parametric components, and documentation standards synchronized into buildable architecture."
      />

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>Model Workspace</h2>
            <p>
              An integrated 2D/3D environment aligned with how architects
              actually think — plan, section, level, and city block all in one
              place.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                2D floorplan canvas with snapping, orthogonal constraints, and
                office drafting standards built-in.
              </li>
              <li>
                3D viewport for massing, facade articulation, structural spans,
                circulation, and urban form.
              </li>
              <li>
                Layer controls for structure, envelope, interiors, landscape,
                and MEP placeholders.
              </li>
              <li>
                Section, elevation, and detail cameras linked to model
                references for instant documentation.
              </li>
              <li>
                Measurement tools for net/gross areas, clear heights, widths,
                slopes, accessible routes, and ramp runs.
              </li>
            </ul>
            <p className="field-helper">
              AI-generated geometry lands here: ready to refine, annotate, and
              push into simulation and documentation.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Blueprint & Floorplan Editor</h2>
            <p>
              Production-level plan authoring, tied directly into BIM logic and
              office standards for lineweights, notation, and symbols.
            </p>
          </div>
          <div className="card-body">
            <label className="field-label">Project Typology</label>
            <select
              className="select-field"
              value={selectedType}
              onChange={(e) => onChangeType(e.target.value)}
            >
              {ARCHITECTURE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <label className="field-label">Design Phase</label>
            <select
              className="select-field"
              value={designPhase}
              onChange={(e) => onChangePhase(e.target.value)}
            >
              {phases.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <p className="field-helper">
              Concept/SD → diagrams and core moves. DD → coordination and
              systems clarity. CD → detail, notation, and constructability. The
              editor adapts checklists and sheet expectations per phase.
            </p>

            <ul className="feature-list">
              <li>
                Parametric walls, slabs, roofs, and stair cores with code
                constraints and practice rules.
              </li>
              <li>
                Door/window families with presets for width, fire rating,
                acoustic, and accessibility requirements.
              </li>
              <li>
                Room tags, area categories, net/gross calculations, and
                space-type classification for scheduling.
              </li>
              <li>
                Symbol libraries for kitchens, patient rooms, labs, classrooms,
                offices, airport gates, and more.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Parametric Component Library</h2>
          <p>
            Treat your design language as software: unit types, office bays,
            teaching clusters, lab benches, and facade bays become intelligent
            building blocks.
          </p>
        </div>
        <div className="card-body parametric-tags">
          {[
            "Residential unit modules",
            "Office bay modules",
            "Core & circulation blocks",
            "Toilet and service pods",
            "Classroom clusters",
            "Hospital patient rooms",
            "Hotel suites & corridors",
            "Retail shell units",
            "Roof terraces & amenity decks",
            "Facade panel systems",
            "Lab bench & service spines",
            "Airport gate & lounge modules",
            "Arena seating & concourse blocks",
            "Landscape terrace & planting zones",
          ].map((item) => (
            <span key={item} className="tag-pill">
              {item}
            </span>
          ))}
        </div>
        <p className="card-footer">
          Each component can embed rules: minimum widths, service clearances,
          daylight expectations, finishes, and structural spans. Architecture AI
          becomes the memory of your best projects.
        </p>
      </div>
    </section>
  );
}

/* ---------------- AI Tools Page ---------------- */

function AIToolsPage({
  selectedType,
  onChangeType,
  aiPrompt,
  onChangePrompt,
  designPhase,
  onChangePhase,
}) {
  const [lastRunMessage, setLastRunMessage] = useState("");

  const handleRunAI = () => {
    setLastRunMessage(
      `AI design study generated for "${selectedType}" at "${designPhase}" phase. Review massing options, layouts, and rule-check summaries in the Design Studio, Simulation, and Documentation workspaces.`
    );
    setTimeout(() => setLastRunMessage(""), 5500);
  };

  return (
    <section className="page">
      <PageHeader
        title="AI Design Tools"
        description="Use AI where it matters: converting briefs into geometry, enforcing standards and codes, and comparing options based on real metrics."
      />

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>AI Design Copilot</h2>
            <p>
              A copilot that understands architectural intent: adjacencies, unit
              mix, cores, daylight, circulation, and program narratives — not
              just boxes in space.
            </p>
          </div>
          <div className="card-body">
            <label className="field-label">Building Typology</label>
            <select
              className="select-field"
              value={selectedType}
              onChange={(e) => onChangeType(e.target.value)}
            >
              {ARCHITECTURE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <label className="field-label">Design Phase Context</label>
            <select
              className="select-field"
              value={designPhase}
              onChange={(e) => onChangePhase(e.target.value)}
            >
              {[
                "Concept Design",
                "Schematic Design",
                "Design Development",
                "Construction Documents",
              ].map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <label className="field-label">Design Brief Prompt</label>
            <textarea
              className="textarea-field"
              rows={6}
              value={aiPrompt}
              onChange={(e) => onChangePrompt(e.target.value)}
            />
            <p className="field-helper">
              Include program, unit mix, heights, key adjacencies, daylight or
              view targets, and any client constraints. The copilot proposes
              multiple schemes that can be refined and documented.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={handleRunAI}
            >
              Generate Design Study
            </button>
            {lastRunMessage && (
              <div className="simulation-message">{lastRunMessage}</div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Automated Code Compliance & Design Rules</h2>
            <p>
              Transform building codes and internal standards from passive PDFs
              into active guardrails for every scheme.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Life-safety: travel distances, exit counts, stair and corridor
                widths, protected egress routes, and exit discharge logic.
              </li>
              <li>
                Accessibility: clearances, ramps, toilets, accessible units,
                seating, and public realm requirements.
              </li>
              <li>
                Zoning & massing: setbacks, step-backs, height controls, FAR,
                coverage, and special overlays per parcel.
              </li>
              <li>
                Office standards: minimum daylight, preferred spans, bay depths,
                unit proportions, and facade rules.
              </li>
              <li>
                Reporting: violation list, annotated plan views, and AI-powered
                suggestions for compliance fixes.
              </li>
            </ul>
            <p className="field-helper">
              Rule sets can be cloned per city, client, or typology. Over time,
              your firm builds its own “internal codebook” inside the system.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Scenario Comparison & Optioneering</h2>
          <p>
            Compare design options the way a seasoned design principal would —
            with full visibility into risk, performance, and upside.
          </p>
        </div>
        <div className="card-body">
          <ul className="feature-list">
            <li>
              Generate multiple schemes from a single prompt with variations in
              massing, cores, unit mix, and envelope.
            </li>
            <li>
              Score each scheme across metrics: GFA/NIA, daylight, compliance
              risk, EUI, and potentially cost indicators.
            </li>
            <li>
              Tag shortlisted options for client presentations and export
              comparison decks as PDF.
            </li>
            <li>
              Maintain an audit trail of which option was chosen, when, and
              based on which metrics — useful for internal and client-facing
              narratives.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Simulation Page ---------------- */

function SimulationPage({ selectedType, designPhase }) {
  return (
    <section className="page">
      <PageHeader
        title="Simulation & Performance"
        description="Energy, daylight, wind, and comfort simulations tied directly to your live model and project context — not a disconnected black box."
      />

      <div className="grid grid-3">
        <CardSimple
          title="Energy Performance"
          body={
            <>
              <p>
                Assess how your design behaves before the MEP consultant or
                energy modeler even opens their tools.
              </p>
              <ul className="feature-list small">
                <li>EUI estimates and envelope performance per typology.</li>
                <li>
                  U-values, SHGC, glazing ratios, and wall/roof assemblies
                  summarized per orientation.
                </li>
                <li>Rough load breakdowns and peak demand indications.</li>
              </ul>
            </>
          }
          footer={`Profiles calibrated for: ${selectedType}. Phase: ${designPhase}.`}
        />
        <CardSimple
          title="Daylight & Shadow Studies"
          body={
            <>
              <p>
                Design facade and massing with light in mind from day one, not
                at the end when it’s too late.
              </p>
              <ul className="feature-list small">
                <li>
                  Sun path-based shadow projections by season/time of day.
                </li>
                <li>
                  Daylight factor / lux maps for key program spaces like living
                  rooms, classrooms, labs, or offices.
                </li>
                <li>
                  Glare and overexposure flags with facade/shading suggestions.
                </li>
              </ul>
            </>
          }
          footer="Feeds directly into facade refinement and interior layouts."
        />
        <CardSimple
          title="Wind & Comfort"
          body={
            <>
              <p>
                Evaluate outdoor comfort and wind-driven risk in the public
                realm and on terraces or balconies.
              </p>
              <ul className="feature-list small">
                <li>
                  Pedestrian comfort zones around podiums, towers, and key
                  entrances.
                </li>
                <li>
                  Roof terraces, balconies, and courtyards flagged for potential
                  discomfort.
                </li>
                <li>
                  Support for mitigation strategies: canopies, massing tweaks,
                  or landscape buffers.
                </li>
              </ul>
            </>
          }
          footer="Helps designers resolve urban design issues before planning hearings or community reviews."
        />
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Scenario Manager</h2>
          <p>
            Manage multiple simulation runs per project and keep their
            assumptions and outputs organized.
          </p>
        </div>
        <div className="card-body">
          <ul className="feature-list">
            <li>
              Give scenarios meaningful names such as “Baseline”, “Improved
              Envelope”, “Optimized Glazing”, “Hybrid HVAC”.
            </li>
            <li>
              Store key metrics per scenario, viewable as charts or tables
              alongside design notes.
            </li>
            <li>
              Export simulation bundles with assumptions and results to send to
              consultants or clients.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Documentation Page (Expanded) ---------------- */

function DocumentationPage({ designPhase }) {
  return (
    <section className="page">
      <PageHeader
        title="Documentation & Sheet Sets"
        description="Produce robust construction documentation: sheet sets, schedules, details, QA checks, and export packages aligned with practice standards."
      />

      <div className="grid grid-3">
        <div className="card">
          <div className="card-header">
            <h2>Sheet Set Generator</h2>
            <p>
              Automatically assemble sheet sets appropriate for each phase:
              planning, tender, building permit, IFC, and as-built.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Phase-based templates: concept decks, SD packages, DD
                coordination sets, CD permit sets.
              </li>
              <li>
                Plans, sections, elevations, and key details bound to model
                views and level markers.
              </li>
              <li>
                Dynamic title blocks with project data, revision history, QA
                signoffs, and sheet numbers.
              </li>
              <li>
                Automatic sheet index generation and reindexing when new sheets
                are added.
              </li>
            </ul>
            <p className="field-helper">
              Current phase: <strong>{designPhase}</strong>. The sheet generator
              can prioritize content and views appropriate for this level of
              detail.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Schedules & Reports</h2>
            <p>
              All the structured data downstream teams expect — synchronized
              with the model and ready for export.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>Door, window, and room schedules linked to BIM elements.</li>
              <li>
                Finishes, fixtures, and equipment lists ready for tender and
                procurement.
              </li>
              <li>
                Material quantities, gross/net areas, and simple take-off data
                to inform cost checks.
              </li>
              <li>
                Code summary reports, simulation summaries, and design
                narratives consolidated as PDFs.
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Detail Libraries & Standards</h2>
            <p>
              Structure your office standards: details, assemblies, notes, and
              legends are centralized instead of rebuilt each project.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Standard detail libraries (facade, roofs, waterproofing, etc.).
              </li>
              <li>
                Typical notes, legends, and code excerpts that can be re-used
                across projects.
              </li>
              <li>
                Region-specific detail variants (climate zones, construction
                methods).
              </li>
              <li>
                Version control on detail libraries so changes are tracked
                firm-wide.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Export & QA Workbench</h2>
          <p>
            Final staging area before documents leave the office: check
            completeness and quality, then export to the right formats.
          </p>
        </div>
        <div className="card-body">
          <ul className="feature-list">
            <li>
              Automated QA checks: sheet count vs. template, missing views,
              empty schedules, untagged rooms.
            </li>
            <li>
              Export sets: BIM (IFC, Revit-compatible formats, DWG), PDFs, and
              data files (CSV, XLSX, JSON).
            </li>
            <li>
              Named export profiles for different recipients: “Client Review”,
              “Planning Submission”, “Tender Issue”, “IFC Issue”.
            </li>
            <li>
              Logging of what was exported, when, and under which design
              revision — for traceable documentation history.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Site & Data Page (Expanded) ---------------- */

function SiteDataPage() {
  return (
    <section className="page">
      <PageHeader
        title="Site, Zoning & Context Data"
        description="Connect every project to its real-world context: parcels, zoning envelopes, urban fabric, climate, and precedent data."
      />

      <div className="grid grid-3">
        <CardSimple
          title="Zoning Explorer"
          body={
            <>
              <p>
                Understand what the land “wants” from your design: allowed
                volume, uses, and controls, presented in designer-friendly form.
              </p>
              <ul className="feature-list small">
                <li>
                  Lot area, allowable FAR, site coverage, and height limits
                  calculated from parcel data.
                </li>
                <li>
                  Setbacks, step-backs, and envelope controls visualized on the
                  massing model.
                </li>
                <li>
                  Allowed uses, overlays, and special provisions flagged as both
                  risks and opportunities.
                </li>
              </ul>
            </>
          }
        />
        <CardSimple
          title="GIS & Urban Context"
          body={
            <>
              <p>
                See the project’s relationship to the wider neighborhood and
                city, not just the red-lines on a survey.
              </p>
              <ul className="feature-list small">
                <li>Street networks, parcels, and rights-of-way.</li>
                <li>
                  Transit stops, bicycle infrastructure, and pedestrian
                  corridors.
                </li>
                <li>
                  Flood zones, green spaces, protected areas, and key amenities.
                </li>
              </ul>
            </>
          }
        />
        <CardSimple
          title="Climate & Environmental Profiles"
          body={
            <>
              <p>
                Bring climate knowledge into early-stage design decisions
                without waiting for a separate report.
              </p>
              <ul className="feature-list small">
                <li>
                  Climate zone classification and typical design benchmarks.
                </li>
                <li>
                  Temperature, solar radiation, and humidity curves across the
                  year.
                </li>
                <li>
                  Wind roses for predominant wind directions used in massing and
                  comfort studies.
                </li>
              </ul>
            </>
          }
        />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>Parcel, Ownership & Planning History</h2>
            <p>
              Connect the design to its legal and administrative context so
              planning strategy is grounded in reality.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>Parcel IDs, ownership records, and existing constraints.</li>
              <li>
                Past applications, approvals, refusals, and conditions (where
                available).
              </li>
              <li>
                Links to planning reports, design review board notes, and local
                guidelines.
              </li>
              <li>
                A structured place to store planning correspondence and
                decisions tied to the model.
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Precedent & Benchmarking</h2>
            <p>
              Study comparable projects and use them as benchmarks for brief,
              massing, and performance.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>Reference built projects by typology and context.</li>
              <li>
                Basic metrics: height, FAR, unit count, program mix, and public
                realm treatment.
              </li>
              <li>
                Links to imagery, awards, and critical commentary to support
                client discussions.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Prefab & Manufacturing Page (Expanded) ---------------- */

function PrefabPage() {
  return (
    <section className="page">
      <PageHeader
        title="Prefab & Manufacturing Handoff"
        description="Translate architectural intent into structured data for industrialized construction: panels, modules, cut lists, and integration with factory workflows."
      />

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>Panelization Engine</h2>
            <p>
              Deconstruct the building into a kit of parts that respects
              structural spans, logistics, and factory constraints.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Automatic panelization of facades, slabs, and roofs based on max
                dimensions and handling/logistics rules.
              </li>
              <li>
                Joint systems encoded for waterproofing, tolerance, acoustics,
                and thermal continuity.
              </li>
              <li>
                Panel numbering aligned with installation sequencing and QA
                checklists.
              </li>
              <li>
                Visual overlay of panel layouts in 3D so designers can review
                and tweak patterns.
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Cut Lists, BOMs & Factory Packages</h2>
            <p>
              Deliver the data factories need instead of relying on manual
              interpretation of drawings.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Cut lists and BOMs exported as CSV, XLSX, and JSON for each
                panel, module, and sub-assembly.
              </li>
              <li>
                DXF/STEP/GLTF geometry exports for manufacturing checks and 3D
                coordination.
              </li>
              <li>
                “Factory views” that show simplified geometry and clear
                dimension strings only relevant to production.
              </li>
              <li>
                Hooks for integration with ERP, MES, or scheduling systems used
                by industrialized construction partners.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Multi-Trade Coordination for Off-Site</h2>
          <p>
            Ensure that architectural, structural, and MEP designs align with
            prefab strategies from day one.
          </p>
        </div>
        <div className="card-body">
          <ul className="feature-list">
            <li>
              Shared views that overlay structure, cladding, and major services
              within prefab modules.
            </li>
            <li>
              Clash checks focused specifically on factory elements and their
              interface with on-site works.
            </li>
            <li>
              Tracking of design decisions that affect factory complexity or
              logistics.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Digital Twin Page (Expanded) ---------------- */

function DigitalTwinPage() {
  return (
    <section className="page">
      <PageHeader
        title="Digital Twin & Operations"
        description="Keep the model alive after handover: as-built, assets, maintenance, sensors, and long-term capital planning integrated into a single twin."
      />

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>As-Built & Asset Synchronization</h2>
            <p>
              Align design intent with construction reality and ongoing changes
              across the building’s life.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>Import as-built BIM models, scans, and redline markups.</li>
              <li>
                Tag systems, equipment, and spaces with persistent asset IDs,
                barcodes, or QR codes.
              </li>
              <li>
                Log deviations between designed and built conditions and their
                impact on performance and access.
              </li>
              <li>
                Keep a synchronized 3D digital twin as the authoritative record
                of the building.
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Maintenance, Utilization & Capital Planning</h2>
            <p>
              Turn operations into structured data tied directly to geometry,
              helping owners plan intelligently.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Maintenance work orders linked to rooms, equipment, and systems.
              </li>
              <li>
                Occupancy and utilization metrics for workplaces, classrooms,
                clinics, or public spaces.
              </li>
              <li>
                Scenario planning for refurbishment, reconfiguration, and
                lifecycle replacement on a floor-by-floor basis.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Sensors, Monitoring & KPIs</h2>
          <p>
            Use the twin as a real-time dashboard: connect live building data
            streams back into the model for continuous performance insight.
          </p>
        </div>
        <div className="card-body">
          <ul className="feature-list">
            <li>
              Connect to BMS, IoT sensors, and metering systems for live
              readings (conceptually; integration points defined in
              architecture).
            </li>
            <li>
              Visualize energy, comfort, and utilization KPIs on plans and in
              charts by zone or system.
            </li>
            <li>
              Track progress against sustainability targets and operational
              benchmarks defined at design stage.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects & Collaboration Page (Expanded) ---------------- */

function ProjectsPage() {
  return (
    <section className="page">
      <PageHeader
        title="Projects & Collaboration"
        description="Treat Architecture AI as the operating system of your practice: projects, pipelines, roles, conversations, and revision history in one place."
      />

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>Active Project Portfolio</h2>
            <p>
              A live overview of projects currently flowing through the system,
              organized by typology, phase, and design focus.
            </p>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Typology</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Gross Area</th>
                  <th>Design Focus</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_PROJECTS.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.type}</td>
                    <td>{p.city}</td>
                    <td>{p.status}</td>
                    <td>{p.area}</td>
                    <td>{p.stage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="card-footer">
            In production, this view becomes filterable by office, sector, PM,
            design principal, risk level, and key milestones — giving leadership
            a real-time map of the work.
          </p>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Design Threads, RFIs & Revision History</h2>
            <p>
              Replace scattered emails and file-share chaos with structured,
              project-bound conversations and change tracking.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Threaded discussions anchored to specific drawings, model views,
                or 3D elements with screenshots/markup.
              </li>
              <li>
                Formal RFIs with statuses, due dates, attachments, and full
                audit trails.
              </li>
              <li>
                Visual revision timelines showing what changed, when, and why at
                both drawing and model level.
              </li>
              <li>
                Exportable communication and revision logs for construction
                administration and dispute resolution.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Roles, Permissions & Pipelines (Conceptual)</h2>
          <p>
            Define how your practice works inside the system: who can do what,
            and how projects move from concept to operations.
          </p>
        </div>
        <div className="card-body">
          <ul className="feature-list">
            <li>
              Role examples: Principal, Project Architect, Designer, Technical
              Lead, BIM Manager, Consultant, Client Viewer.
            </li>
            <li>
              Permission schemes determining who can modify schemes, run AI,
              issue documentation, or approve exports.
            </li>
            <li>
              Configurable project pipelines: competition → concept → SD → DD →
              CD → CA → twin.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Admin & Settings Page (Expanded) ---------------- */

function AdminSettingsPage({ selectedType, onChangeType }) {
  const modelProviders = [
    "OpenAI – Design reasoning and layout optimization",
    "Anthropic – Long-context compliance and narrative analysis",
    "Local Geometry Kernel – Solid modeling and topology solvers",
    "Thermal/Daylight Engine – External simulation cluster",
  ];

  const dataSources = [
    "Municipal Zoning & Parcel APIs",
    "Global Climate & Weather Feeds",
    "BIM Repositories (Revit, IFC, DWG)",
    "Manufacturer Material & Assembly Databases",
  ];

  const nodeTypes = [
    "Docker microservices",
    "n8n workflow nodes",
    "Postgres schemas & materialized views",
    "Integration connectors",
    "Frontend visualization nodes",
  ];

  return (
    <section className="page">
      <PageHeader
        title="Administration & Platform Settings"
        description="Control the technical and organizational backbone of Architecture AI: AI providers, data sources, node types, tenant defaults, and governance."
      />

      <div className="grid grid-3">
        <SettingsCard
          title="Model Providers"
          description="AI and simulation engines that can be called for design reasoning, code analysis, and performance studies."
          items={modelProviders}
        />
        <SettingsCard
          title="Data Sources"
          description="Systems that feed regulations, climate data, building information, and materials into your design workflows."
          items={dataSources}
        />
        <SettingsCard
          title="Node Types"
          description="Core runtime components shaping how workflows execute, store data, and surface insights to users."
          items={nodeTypes}
        />
      </div>

      <div className="grid grid-2 admin-lower-grid">
        <div className="card">
          <div className="card-header">
            <h2>Tenant Defaults & Typology Focus</h2>
            <p>
              Configure how the platform behaves out-of-the-box for this
              practice or regional studio.
            </p>
          </div>
          <div className="card-body">
            <label className="field-label">
              Default Typology for New Projects
            </label>
            <select
              className="select-field"
              value={selectedType}
              onChange={(e) => onChangeType(e.target.value)}
            >
              {ARCHITECTURE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <p className="field-helper">
              This controls initial templates, metrics, and AI prompts when a
              new project is created. It encodes your main market or studio
              focus.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Security, Audit & Compliance (Conceptual)</h2>
            <p>
              The conceptual hooks where your security and compliance team can
              integrate their policies.
            </p>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>
                Access logs and audit trails for changes to workflows, rules,
                and data sources.
              </li>
              <li>
                Hooks for SSO/identity providers and role-based access control
                policies.
              </li>
              <li>
                Tenant isolation and configuration for multi-office or
                multi-client environments.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Legal & Ownership Page (New) ---------------- */

function LegalPage() {
  return (
    <section className="page legal-page">
      <PageHeader
        title="Legal & Ownership"
        description="High-level legal terms summarizing ownership, authorship, and usage of the Architecture AI Blueprint & 3D Design Automation Suite."
      />

      <div className="card legal-card">
        <div className="card-header">
          <h2>1. Ownership & Intellectual Property</h2>
        </div>
        <div className="card-body">
          <p>
            The Architecture AI Blueprint & 3D Design Automation Suite,
            including its architecture, designs, user interface concepts,
            workflow logic, documentation, and all related code and materials
            (collectively, the “System”), is the sole intellectual property of{" "}
            <strong>Maria Robles</strong>.
          </p>
          <ul className="feature-list">
            <li>
              All rights, title, and interest in and to the System, including
              any enhancements, modifications, or derivative works based on the
              System (unless otherwise agreed in writing), are owned exclusively
              by Maria Robles.
            </li>
            <li>
              No external contractors, third-party studios, agencies, or
              open-contribution communities have authored or contributed to the
              proprietary logic, architecture, or workflows of this System.
            </li>
            <li>
              The System is presented as a clean, single-author project,
              suitable for due diligence and potential IP transfer, subject to a
              formal purchase agreement.
            </li>
          </ul>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>2. Clean-Code & Non-Contribution Representation</h2>
        </div>
        <div className="card-body">
          <p>
            To the best of the owner’s knowledge and records, the System has
            been created as a clean IP asset:
          </p>
          <ul className="feature-list">
            <li>
              No external developers, subcontractors, or agencies have commit
              rights to the private repositories or code underlying this System.
            </li>
            <li>
              No external party has any ownership claim or royalty entitlement
              in relation to the System, its branding, or its architecture.
            </li>
            <li>
              Open-source components (such as frameworks or libraries) are used
              only at the runtime/implementation level, where applicable, and
              are not presented as proprietary IP.
            </li>
          </ul>
          <p className="field-helper">
            Any final sale or licensing agreement should still be reviewed by
            the buyer’s legal counsel. This page is a summary, not formal legal
            advice.
          </p>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>3. Evaluation Use vs. Transfer of Rights</h2>
        </div>
        <div className="card-body">
          <p>
            Until a formal purchase or license agreement is signed, any access
            to the System, its code, or its documentation is granted strictly
            for <strong>evaluation purposes only</strong>.
          </p>
          <ul className="feature-list">
            <li>
              Prospective buyers and reviewers may view and evaluate the System
              under non-disclosure and confidentiality expectations as agreed
              with Maria Robles.
            </li>
            <li>
              No license is granted to reproduce, commercialize, re-sell, white
              label, or develop derivative platforms based on the System during
              the evaluation phase.
            </li>
            <li>
              Transfer of ownership or licensing terms (exclusive or
              non-exclusive) will be clearly laid out in a separate written
              agreement signed by all parties.
            </li>
          </ul>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>4. Non-Replication & Reverse Engineering</h2>
        </div>
        <div className="card-body">
          <p>
            Prospective buyers and evaluators agree that they will not use any
            documentation, diagrams, workflows, or UI/UX concepts from the
            System to build a directly competing platform without a formal
            license or transfer agreement.
          </p>
          <ul className="feature-list">
            <li>
              Reverse engineering or re-implementing the System’s unique
              multi-layer architecture, workflows, or naming conventions for
              commercial sale without permission is prohibited.
            </li>
            <li>
              High-level industry concepts (e.g., “AI for architecture”) are
              naturally not restricted, but the specific integrated structure,
              terminology, and implementation of this System remain proprietary.
            </li>
          </ul>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>5. Warranty, Liability & Disclaimers</h2>
        </div>
        <div className="card-body">
          <p>
            The System is provided for evaluation and negotiation purposes{" "}
            <strong>“as is”</strong>, without any express or implied warranty as
            to fitness for a particular purpose, merchantability, or performance
            in a production environment.
          </p>
          <ul className="feature-list">
            <li>
              Until a separate signed agreement is executed, Maria Robles makes
              no guarantee regarding uptime, compatibility, or suitability for
              deployment in any particular jurisdiction or regulatory context.
            </li>
            <li>
              Prospective buyers remain responsible for performing their own
              technical, legal, and commercial due diligence.
            </li>
            <li>
              Any future limitation of liability, support commitments, and
              warranties will be defined within the final purchase or license
              agreement.
            </li>
          </ul>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>6. Confidentiality & Non-Disclosure</h2>
        </div>
        <div className="card-body">
          <p>
            Any materials shared during evaluation (including code snippets,
            documents, diagrams, demos, or walkthroughs) are to be treated as{" "}
            <strong>confidential</strong>.
          </p>
          <ul className="feature-list">
            <li>
              Prospective buyers agree not to share materials with third parties
              other than advisors bound by similar confidentiality obligations.
            </li>
            <li>
              Screenshots, recordings, or exports from live demos should not be
              published or circulated outside the evaluation group without
              written consent.
            </li>
          </ul>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>7. Attribution & Branding</h2>
        </div>
        <div className="card-body">
          <p>
            The System is currently branded as{" "}
            <strong>
              “Architecture AI – Blueprint & 3D Design Automation Suite”
            </strong>{" "}
            and is authored by <strong>Maria Robles</strong>.
          </p>
          <ul className="feature-list">
            <li>
              Post-sale branding, white-labeling, or re-naming can be defined as
              part of the purchase or licensing negotiations.
            </li>
            <li>
              Until such an agreement is executed, references to the System in
              external communications should respect the current author and
              owner credit: <strong>© 2025 Maria Robles</strong>.
            </li>
          </ul>
        </div>
      </div>

      <div className="card legal-card">
        <div className="card-header">
          <h2>8. Governing Law & Jurisdiction</h2>
        </div>
        <div className="card-body">
          <p>
            The specific governing law and jurisdiction for any final agreement
            relating to the sale or licensing of the System will be set out in
            the formal contract signed between Maria Robles and the buyer.
          </p>
          <p className="field-helper">
            This page is a high-level summary intended to support buyer
            understanding and due diligence. It is not itself a legal contract
            and does not replace formal legal advice.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

function AppFooter() {
  return (
    <footer className="app-footer">
      <span>
        © 2025 <strong>Maria Robles</strong>. All rights reserved. Architecture
        AI – Blueprint &amp; 3D Design Automation Suite.
      </span>
    </footer>
  );
}

/* ---------------- Shared Components ---------------- */

function PageHeader({ title, description }) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function StatCard({ label, value, helper }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value.toLocaleString()}</div>
      <div className="stat-helper">{helper}</div>
    </div>
  );
}

function StatusPill({ status }) {
  const normalized = status.toLowerCase();
  let cls = "status-pill-neutral";
  if (normalized === "ready") cls = "status-pill-ready";
  if (normalized === "running") cls = "status-pill-running";
  if (normalized === "scheduled") cls = "status-pill-neutral";
  return <span className={`status-pill ${cls}`}>{status}</span>;
}

function CardSimple({ title, body, footer }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>{title}</h2>
      </div>
      <div className="card-body">{body}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

function SettingsCard({ title, description, items }) {
  return (
    <div className="settings-card">
      <h2>{title}</h2>
      <p className="settings-description">{description}</p>
      <ul className="settings-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function MetricRow({ label, value }) {
  return (
    <div className="metric-row">
      <span className="metric-label">{label}</span>
      <span className="metric-value">{value}</span>
    </div>
  );
}

export default App;
