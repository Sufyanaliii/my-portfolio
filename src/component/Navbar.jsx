export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Muhammad Sufyan</h2>
    </nav>
  );
}

const styles = {
  nav: {
    height: "70px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "rgba(10, 120, 223, 0.85)", // dark glass
    backdropFilter: "blur(12px)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 8px 30px rgba(10, 69, 231, 0.5)",
  },
  // logo: {
  //   fontSize: "22px",
  //   fontWeight: "700",
  //   letterSpacing: "1px",
  //   background: "linear-gradient(90deg, #22c55e, #16a34a)",
  //   WebkitBackgroundClip: "text",
  //   WebkitTextFillColor: "transparent",
  // },
};
