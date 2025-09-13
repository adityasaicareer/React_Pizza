import Menu from "./Menu";
import Header from "./Header";
import Footer from "./Footer";
import "../public/index.css";

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;
// in jsx we cannot use some of the css/html keywords as they have a different meaning in javascript
// such as class was called as className
