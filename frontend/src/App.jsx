import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";

function App(props) {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Header />
      {props.children}
      <Footer />
    </>
  );
}

export default App;
