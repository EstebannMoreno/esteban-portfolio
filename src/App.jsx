const projects = [
  {
    title: "Implied Volatility Surface & Heston Calibration",
    description:
      "Full quantitative finance pipeline: Black-Scholes pricing, implied volatility extraction, volatility surface construction and Heston calibration.",
    link: "https://github.com/EstebannMoreno/implied-vol-surface-heston-calibration",
    tags: ["C++", "Python", "Heston", "Calibration"],
  },
  {
    title: "Stochastic Modelling",
    description:
      "Numerical and stochastic modelling experiments applied to quantitative finance.",
    link: "https://github.com/EstebannMoreno/stochastic_modelling",
    tags: ["Python", "Monte Carlo", "Simulation"],
  },
  {
    title: "Sobol Sensitivity Analysis",
    description:
      "Sensitivity analysis framework using Sobol indices and numerical methods.",
    link: "https://github.com/EstebannMoreno/sobol_sensitivity_analysis",
    tags: ["Python", "Sobol", "Numerical Methods"],
  },
];

export default function App() {
  return (
    <main style={{ background: "#000", color: "#fff", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "120px 24px" }}>
        <p style={{ color: "#71717a", letterSpacing: "4px", textTransform: "uppercase", fontSize: "14px" }}>
          Applied Mathematics · Quantitative Finance
        </p>

        <h1 style={{ fontSize: "64px", lineHeight: "1.05", maxWidth: "900px", marginTop: "24px" }}>
          Building quantitative models, numerical systems and financial tooling.
        </h1>

        <p style={{ color: "#a1a1aa", fontSize: "20px", lineHeight: "1.7", maxWidth: "700px", marginTop: "32px" }}>
          Engineering student focused on quantitative finance, stochastic modelling, numerical methods and production-oriented automation.
        </p>

        <div style={{ display: "flex", gap: "16px", marginTop: "40px" }}>
          <a href="#projects" style={{ background: "white", color: "black", padding: "16px 24px", borderRadius: "16px", textDecoration: "none" }}>
            View Projects
          </a>
          <a href="https://github.com/EstebannMoreno" target="_blank" style={{ color: "white", padding: "16px 24px", border: "1px solid #3f3f46", borderRadius: "16px", textDecoration: "none" }}>
            GitHub
          </a>
        </div>
      </section>

      <section id="projects" style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 24px" }}>
        <p style={{ color: "#71717a", letterSpacing: "4px", textTransform: "uppercase", fontSize: "14px" }}>
          Selected Work
        </p>

        <h2 style={{ fontSize: "42px", marginTop: "16px" }}>
          Quantitative & Engineering Projects
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginTop: "48px" }}>
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              style={{
                background: "#09090b",
                border: "1px solid #27272a",
                borderRadius: "24px",
                padding: "28px",
                color: "white",
                textDecoration: "none",
              }}
            >
              <h3 style={{ fontSize: "22px" }}>{project.title}</h3>
              <p style={{ color: "#a1a1aa", lineHeight: "1.7", marginTop: "16px" }}>
                {project.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      border: "1px solid #3f3f46",
                      borderRadius: "999px",
                      padding: "6px 10px",
                      color: "#a1a1aa",
                      fontSize: "12px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "100px 24px" }}>
        <p style={{ color: "#71717a", letterSpacing: "4px", textTransform: "uppercase", fontSize: "14px" }}>
          About
        </p>

        <h2 style={{ fontSize: "42px", marginTop: "16px" }}>
          Engineering & Quantitative Finance
        </h2>

        <div style={{ color: "#a1a1aa", fontSize: "18px", lineHeight: "1.8", maxWidth: "750px", marginTop: "32px" }}>
          <p>Engineering background in applied mathematics and mechanics at ENSEIRB-MATMECA.</p>
          <p>Master IREF in Quantitative Finance and Actuarial Science at the University of Bordeaux.</p>
          <p>Experience in portfolio management analytics, valuation and automation at Edmond de Rothschild Private Equity.</p>
        </div>
      </section>
    </main>
  );
}