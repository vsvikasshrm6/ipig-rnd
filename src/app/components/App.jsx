import React, { Suspense, useState } from "react";
import { Divider, TextField, Button, ThemeProvider, createTheme, Box, CircularProgress, Typography } from '@mui/material';
import { useRouter } from 'next/navigation'

const theme = createTheme({
    palette: {
        primary: {
            main: "#F57C00",
        },
    },
});

const GradientCircularProgress = ({ value }) => (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress
            variant="determinate"
            value={100}
            size={80}
            thickness={4}
            sx={{
                color: '#02164F',
            }}
        />
        <CircularProgress
            variant="determinate"
            value={value}
            size={80}
            thickness={4}
            sx={{
                color: '#F37022',
                position: 'absolute',
                left: 0,
            }}
        />
        <Box
            sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Typography variant="caption" component="div" color="text.secondary">
                {`${Math.round(value)}%`}
            </Typography>
        </Box>
    </Box>
);

function App() {
    
    const [toggleHeat, setToggleHeat] = useState(false);
    const [toggleLine, setToggleLine] = useState(false);
    
    const [heatmapComponent, setHeatmapComponent] = useState(null);
    const [linechartComponent, setLinechartComponent] = useState(null);
    
    const [heatProgress, setHeatProgress] = useState(0);
    const [lineProgress, setLineProgress] = useState(0);
    
    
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
        
        import("./Heatmap.jsx").then(module => {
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
                setLineProgress(Math.random()*(99-90)+90) // FAKE LOADING CIRCLE IMPLEMENTATION -> set last progress value before importing module, to any number between 90 and 99
                clearInterval(interval);
            }
        }, 150); // FAKE LOADING CIRCLE IMPLEMENTATION -> 200 to 150
        import("./LineGraph.jsx").then(module => {
            const LineGraph = module.default;
            setLinechartComponent(<LineGraph />);
            clearInterval(interval);
            setLineProgress(100);
        });
    };

    // Sending page number to page.tsx
    const router = useRouter();
    const [pageNumber, setPageNumber] = useState(1);

    const handlePageNumberSubmit = (event) => {
        
          setPageNumber(event);
          
      };   

    return (
        <ThemeProvider theme={theme}>
            <div className="graph-container">
                {/* <div className="page-container">
                    <div className="page">
                        < TextField 
                            onKeyUp={ (event) => {
                                if (event.key == 'Enter')
                                    {handlePageNumberSubmit(event.target.value);
                                }
                            }}
                            placeholder="Page Number"
                        />
                    </div>
                </div> */}
                <div className="top-half">
                    {!toggleHeat ? (
                        <Button
                            className="button"
                            onClick={renderHeatmap}
                            variant="contained"
                            color="primary"
                            style={{
                                margin: "auto",
                                color: "white",
                                display: "block"
                                 
                            }}
                        >
                            Draw Heatmap
                        </Button>
                    ) : heatProgress < 100 ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', margin: '10px' }}>
                            <GradientCircularProgress value={heatProgress} />
                        </Box>
                    ) : (
                        <div id="heatmap-container">
                            {heatmapComponent}
                        </div>
                    )}
                </div>
                
                <Divider style={{ padding: 10 }}>Center</Divider>
                
                <div className="bottom-half">
                    {!toggleLine ? (
                        <Button
                            onClick={renderLinechart}
                            variant="contained"
                            color="primary"
                            style={{
                                margin: "auto", 
                                color: "white",
                                display: "block",
                            }}
                        >
                            Draw Linechart
                        </Button>
                    ) : lineProgress < 100 ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', margin: '10px' }}>
                            <GradientCircularProgress value={lineProgress} />
                        </Box>
                    ) : (
                        <div id="linechart-container">
                            {linechartComponent}
                        </div>
                    )}
                </div>
            </div>
        </ThemeProvider>
    );
}

export default App;