import Header from "./Header";
import Footer from "./Footer";
// Remova a linha do ProgressBar que estava aqui

function LayoutContainer({ children }) {
  return (
    <>
      <Header />
      {}
      <main style={{ padding: "20px" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default LayoutContainer;