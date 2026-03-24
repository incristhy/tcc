import Header from "./Header";
import Footer from "./Footer";
import ProgressBar from "../ui/ProgressBar";

function LayoutContainer({ children }) {
  return (
    <>
      <Header />
      <ProgressBar />
      <main style={{ padding: "20px" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default LayoutContainer;