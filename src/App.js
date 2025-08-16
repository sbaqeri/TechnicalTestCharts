import data from "./data/data.json";
import LineChart from "./components/LineChart";

function App() {
  return (
    <div>
      {data.map((chart, i) => (
        <LineChart key={i} title={chart.title} data={chart.data} />
      ))}
    </div>
  );
}

export default App;
