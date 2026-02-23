import Header from "./Header";
import Footer from "./Footer";

function LayoutContainer({ children }) {
  return (
    <>
      <Header />
      <main style={{ padding: "20px" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default LayoutContainer;