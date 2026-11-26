
import Header from "./components/Layout/Header";
import Summary from "./components/Layout/Summary/Summary";
import Meals from "./components/Meals/Meals";
import Cart from "./components/Cart/Cart";

function App() {
  return (
    <>
      <Cart />
      <Header />
      <Summary />
      <Meals />
    </>
  );
}

export default App;
