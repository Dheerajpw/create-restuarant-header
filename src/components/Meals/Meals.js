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
        </div>
      ))}
    </section>
  );
}

export default Meals;