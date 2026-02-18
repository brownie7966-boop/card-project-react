import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Medical Departments</h1>

      <div className="card-container">
        <Card
          img="https://picsum.photos/400/250?1"
          title="Cardiology"
          description="Heart aur blood circulation ke diseases ka treatment."
        />

        <Card
          img="https://picsum.photos/400/250?2"
          title="Neurology"
          description="Brain aur nervous system problems ka ilaaj."
        />

        <Card
          img="https://picsum.photos/400/250?3"
          title="Orthopedics"
          description="Bones aur joints ke issues ka treatment."
        />

        <Card
          img="https://picsum.photos/400/250?4"
          title="Pediatrics"
          description="Bachon ki medical care services."
        />

        <Card
          img="https://picsum.photos/400/250?5"
          title="Dental Care"
          description="Teeth aur gums ki treatment services."
        />

        <Card
          img="https://picsum.photos/400/250?6"
          title="Emergency"
          description="24/7 emergency medical support."
        />
      </div>
    </div>
  );
}

export default App;
