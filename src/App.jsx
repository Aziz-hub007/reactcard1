import Card from "./components/Card";
import { fruits } from "./data/fruits";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1 className="title">Fruit</h1>

      <div className="grid">
        {fruits.map((fruit, index) => (
          <Card key={index} name={fruit.name} emoji={fruit.emoji} />
        ))}
      </div>
    </div>
  );
}

export default App;