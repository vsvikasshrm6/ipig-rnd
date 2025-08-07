import React, { useState, useEffect } from "react";
import Plot from "react-plotly.js";
import Buttons from "./Buttons";

export default function Heatmap(props) {
  const [data, setData] = useState(null);
  const [whiteThreshold, setWhiteThreshold] = useState(0.9);

  useEffect(() => {
    fetch("/graphing/data.csv")
      .then((response) => response.text())
      .then((text) => {
        const rows = text
          .trim()
          .split("\n")
          .map((row) => row.split(","));
        const sensors = rows.shift();
        // let values = rows.map(row => row.map(Number));
        let output = rows[0].map((_, colIndex) =>
          rows.map((row) => row[colIndex])
        );
        // console.log({output})
        setData({
          x: Array.from({ length: 5000 }, (v, i) => i),
          y: sensors,
          // y: [...Array(240).keys()].map((el) => `s${el}`),
          z: output,
        });
        // console.log(data);
      });
  }, []);

  return (
    <div className="heatmap">
      <div className="button-container1">
        <Buttons
          state={whiteThreshold}
          setState={setWhiteThreshold}
          type="heatmap"
        />

        <p>Current Threshold: {whiteThreshold}</p>
      </div>

      {/* <h1 className="heatmap-title">IPIG HeatMap</h1> */}
      {data && (
        <Plot
          data={[
            {
              x: data.x,
              y: data.y,
              z: data.z,
              type: "heatmap",
              colorscale: [
                // [0.5,'rgb(120,120,120)'],

                [0, "rgb(0,0,0)"],
                [whiteThreshold, "rgb(120,120,120)"], // white-threshold range
                [1, "rgb(255,255,255)"],
              ],
            },
          ]}
          layout={{
            xaxis: {},
            yaxis: {
              autorange: "reversed",
            },
            dragmode: "pan",
            width: window.innerWidth,
            height: 800,
            autosize: true,
            automargin: true,
            margin: {
              t: 10, // Reduced top margin
              l: 50,
              r: 50,
              b: 50,
            },
          }}
          config={{
            scrollZoom: true,
          }}
        />
      )}
    </div>
  );
}
