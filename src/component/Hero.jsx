export default function Hero() {
  return (
    <section style={{ padding: "80px", textAlign: "center" }}>
      <h1>Hi, I’m Muhammad Sufyan 👋</h1>
      <p>React Developer | Firebase | Flutter</p>
      <a
        href="/Muhammad_Sufyan_CV.pdf"  // Now it's in public folder
        download="Muhammad_Sufyan_CV.pdf"
        style={{
          display: "inline-block",
          padding: "12px 24px",
          backgroundColor: "#0283fc",
          color: "white",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: "bold"
        }}
      >
        Download CV
      </a>
    </section>
  );
}