import React, { useState } from "react";
import "./carlist.css";
function Favoritecars() {
  const [car, setCar] = useState([]);
  const [year, setYear] = useState([new Date().getFullYear()]);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");

  function handleAddCar() {
    const newCar = { year: year, make: make, model: model };

    setCar((c) => [...c, newCar]);

    setYear(new Date().getFullYear());
    setMake("");
    setModel("");
  }

  function handleDeleteCar(index) {
    setCar((c) => c.filter((_, i) => i !== index));
  }

  function handleYear(event) {
    setYear(event.target.value);
  }

  function handleMake(event) {
    setMake(event.target.value);
  }

  function handleModel(event) {
    setModel(event.target.value);
  }

  return (
    <div>
      <h2>🏎 my favorite Cars: 🏎</h2>
      <ul>
        {car.map((car, index) => (
          <li key={index} onClick={() => handleDeleteCar(index)}>
            {car.year} {car.make} {car.model}
          </li>
        ))}
      </ul>
      <input type="number" value={year} onChange={handleYear} />
      <br />
      <input
        type="text"
        value={make}
        onChange={handleMake}
        placeholder="Enter car make"
      />
      <br />
      <input
        type="text"
        value={model}
        onChange={handleModel}
        placeholder="Enter car model"
      />{" "}
      <br />
      <button onClick={handleAddCar}>Add car</button>
    </div>
  );
}

export default Favoritecars;
