// app/page.tsx
"use client";
import React, { useState, Suspense } from "react";
import {
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  TextField,
  Button,
  ThemeProvider,
  createTheme,
  Box,
  CircularProgress,
  Typography,
  Divider,
} from "@mui/material";
import { useSharedContext } from "./SharedContext";
import test from "./backend/test";

const theme = createTheme({
  palette: {
    primary: {
      main: "#F57C00",
    },
  },
});

const GradientCircularProgress = ({ value }: any) => (
  <Box sx={{ position: "relative", display: "inline-flex" }}>
    <CircularProgress
      variant="determinate"
      value={100}
      size={80}
      thickness={4}
      sx={{
        color: "#02164F",
      }}
    />
    <CircularProgress
      variant="determinate"
      value={value}
      size={80}
      thickness={4}
      sx={{
        color: "#F37022",
        position: "absolute",
        left: 0,
      }}
    />
    <Box
      sx={{
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography variant="caption" component="div" color="text.secondary">
        {`${Math.round(value)}%`}
      </Typography>
    </Box>
  </Box>
);

const Page = () => {
  const { pageNumber, setPageNumber } = useSharedContext();

  const [isLoading, setIsLoading] = useState(false);

  const [toggleHeat, setToggleHeat] = useState(false);
  const [toggleLine, setToggleLine] = useState(false);

  const [heatmapComponent, setHeatmapComponent] = useState(<></>);
  const [linechartComponent, setLinechartComponent] = useState(<></>);

  const [heatProgress, setHeatProgress] = useState(0);
  const [lineProgress, setLineProgress] = useState(0);

  const [selectedFile, setSelectedFile] = useState("a.bin");

  const handlePageNumberSubmit = (event: any) => {
    const page = event.target.value;

    if (page >= 1) {
      if (event.key === "Enter") {
        setPageNumber(event.target.value);
      }
    }
  };

  const handleFileChange = (event: any) => {
    setSelectedFile(event.target.value as string);
  };

  const handleSendData = async () => {
    setIsLoading(true);
    try {
      const data = await test(pageNumber, selectedFile);
      console.log(data[0]);
      console.log(data[1]);

      const response = await fetch("/api/graphData/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageData: data[0],
          rawData: data[1],
        }),
      });
      if (!response.ok) {
        throw new Error("Operation failed");
      }
      const result = await response.json();
      console.log(result.message);
      // alert("Data sent to graphs and converter script executed successfully!");
    } catch (error) {
      console.error("Error:", error);
      alert("Error in operation. Check console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderHeatmap = () => {
    setToggleHeat(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setHeatProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 200);

    import("./components/Heatmap.jsx").then((module) => {
      const Heatmap = module.default;
      setHeatmapComponent(<Heatmap />);
      clearInterval(interval);
      setHeatProgress(100);
    });
  };

  const renderLinechart = () => {
    setToggleLine(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 40;
      setLineProgress(progress);
      if (progress >= 100) {
        setLineProgress(Math.random() * (99 - 90) + 90);
        clearInterval(interval);
      }
    }, 150);
    import("./components/LineGraph.jsx").then((module) => {
      const LineGraph = module.default;
      setLinechartComponent(<LineGraph />);
      clearInterval(interval);
      setLineProgress(100);
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="container">
        <div className="page-container">
          <FormControl fullWidth>
            <InputLabel id="file-select-label">Select BIN file</InputLabel>
            <Select
              labelId="file-select-label"
              id="file-select"
              value={selectedFile}
              label="Select file"
              onChange={handleFileChange}
            >
              <MenuItem value="a.bin">a.bin</MenuItem>
              <MenuItem value="b.bin">b.bin</MenuItem>
              <MenuItem value="c.bin">c.bin</MenuItem>
              <MenuItem value="d.bin">d.bin</MenuItem>
            </Select>
          </FormControl>

          <TextField
            // onKeyUp={handlePageNumberSubmit}
            placeholder="Page Number"
            onChange={(e) => setPageNumber(parseInt(e.target.value))}
          />
          <Button
            onClick={handleSendData}
            disabled={isLoading}
            variant="contained"
            color="primary"
          >
            {isLoading ? "Processing..." : "Send data to graphs"}
          </Button>

          <p>Current page number: {pageNumber}</p>
        </div>

        <div className="graph-container">
          <div className="top-half">
            {!toggleHeat ? (
              <Button
                className="button"
                onClick={renderHeatmap}
                variant="contained"
                color="primary"
              >
                Draw Heatmap
              </Button>
            ) : heatProgress < 100 ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "10px",
                }}
              >
                <GradientCircularProgress value={heatProgress} />
              </Box>
            ) : (
              <div id="heatmap-container">{heatmapComponent}</div>
            )}
          </div>

          <Divider style={{ padding: 10 }}>Center</Divider>

          <div className="bottom-half">
            {!toggleLine ? (
              <Button
                onClick={renderLinechart}
                variant="contained"
                color="primary"
              >
                Draw Linechart
              </Button>
            ) : lineProgress < 100 ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "10px",
                }}
              >
                <GradientCircularProgress value={lineProgress} />
              </Box>
            ) : (
              <div id="linechart-container">{linechartComponent}</div>
            )}
          </div>
        </div>

        {/* <div className="pig-container">
          
        </div> */}
      </div>
    </ThemeProvider>
  );
};

export default Page;
