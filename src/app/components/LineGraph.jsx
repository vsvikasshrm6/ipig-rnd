import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import Buttons from "./Buttons";

const num = 369;
const datakeys = Array.from({ length: num }, (_, i) => `s${i + 1}`);

const lineComponents = datakeys.map((datakey, index) => (
  <Line
    key={datakey}
    type="monotone"
    dataKey={datakey}
    stroke={index % 2 === 0 ? "#f37022" : "#02164F"}
    dot={false}
    isAnimationActive={false}
  />
));

function LineGraph() {
  const [width, setWidth] = useState(1000);
  const [rawData, setRawData] = useState([]);

  useEffect(() => {
    // Fetch the data when the component mounts
    fetch("/api/graphData")
      .then((response) => response.json())
      .then((data) => setRawData(data))
      .catch((error) => console.error("Error fetching raw data:", error));
  }, []);

  if (rawData.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Buttons state={width} setState={setWidth} type="line" />
      {lineComponents.map((line, index) => (
        <div key={index}>
          <LineChart
            width={width}
            height={100}
            data={rawData}
            margin={{ top: 0, right: 20, bottom: 20, left: 0 }}
          >
            {line}
            {index === num - 1 && <XAxis />}
            <YAxis type="number" domain={["dataMin", "dataMax"]} />
            <Tooltip />
          </LineChart>
        </div>
      ))}
    </div>
  );
}

export default LineGraph;
