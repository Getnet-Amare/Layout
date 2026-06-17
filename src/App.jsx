import Header from "./header/Header";
import List from "./body/list.jsx";
import Footer from "./footer/Footer.jsx";
import "./index.css";

function App() {
  return (
    <>
      <body className="body">
        <Header />
        <List />
        <Footer />
      </body>
    </>
  );
}

export default App;
