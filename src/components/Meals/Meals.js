
import { useContext } from "react";
import CartContext from "../../store/CartContext";
import "./Meals.css";

const DUMMY_MEALS = [
  {
    id: "m1",
    name: "Sushi",
    description: "Finest fish and veggies",
    price: 22.99,
  },
  {
    id: "m2",
    name: "Schnitzel",
    description: "A german specialty!",
    price: 16.5,
  },
  {
    id: "m3",
    name: "Barbecue Burger",
    description: "American, raw, meaty",
    price: 12.99,
  },
  {
    id: "m4",
    name: "Green Bowl",
    description: "Healthy and green.",
    price: 18.99,
  },
];

function Meals() {
  const cartCtx = useContext(CartContext);

  function submitHandler(event, meal) {
    event.preventDefault();

    const enteredAmount = event.target.amount.value;
    const amount = +enteredAmount;

    cartCtx.addItem({
      id: meal.id,
      name: meal.name,
      description: meal.description,
      price: meal.price,
      amount: amount,
    });
  }

  return (
    <section className="meals">
      {DUMMY_MEALS.map((meal) => (
        <div className="meal-item" key={meal.id}>
          <div>
            <h3>{meal.name}</h3>
            <p className="meal-description">
              {meal.description}
            </p>
            <p className="meal-price">
              ${meal.price.toFixed(2)}
            </p>
          </div>

          <form
            onSubmit={(event) => submitHandler(event, meal)}
          >
            <div className="meal-form">
              <label htmlFor={meal.id}>Amount</label>
              <input
                id={meal.id}
                name="amount"
                type="number"
                min="1"
                max="5"
                step="1"
                defaultValue="1"
              />
            </div>

            <button type="submit">+ ADD</button>
          </form>
        </div>
      ))}
    </section>
  );
}

export default Meals;
