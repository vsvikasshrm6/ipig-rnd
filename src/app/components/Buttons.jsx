import React from "react";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Fab } from "@mui/material";

// <button id="incr" onClick={handleIncrease}> + </button>
        // <button id="decr" onClick={props.width <1000 ? alert("cannot decrease further") : handleDecrease}> - </button>

function Buttons(props) {

        function handleIncrease() {

            if (props.type === "line") {
                props.setState(props.state+1000);
            } else if (props.type === "heatmap") {

                // adding 9s after 0.9: 0.9 -> 0.99

                const currentValue = props.state.toString();
                const [intPart,decimalPart = ""] = currentValue.split('.');
                const newDecimalPart = decimalPart + "9";
                const newValue = Number(`${intPart}.${newDecimalPart}`);

                if(!isNaN(newValue) && newValue < 1) {
                    props.setState(newValue);
                }
            }
        }
    
        function handleDecrease() {
            if (props.type === "line"){
                props.setState(props.state-1000);
            } else if (props.type === "heatmap") {

                // removing 9s after 0.9: 0.99 -> 0.9

                const currentValue = props.state.toString();
                const [intPart, decimalPart = ""] = currentValue.split('.');
                
                if (decimalPart.length > 1) {
                    const newDecimalPart = decimalPart.slice(0, -1);
                    const newValue = Number (`${intPart}.${newDecimalPart}`);
                    props.setState(newValue);
                } else {
                    alert("Cannot decrease further");
                }
            }
        }
    


    return (
        
        <div className= {
            props.type === "line" ? ("button-container-"+props.type)  : ("button-container"+props.type)
        }>  
        {/* {console.log(props.type)} */}

            <Fab 
                onClick={handleIncrease} 
                color="primary" aria-label="add"> 
                <AddIcon />
            </Fab>

            <Fab 
                className="right" 
                onClick={handleDecrease} 
                color="primary" 
                aria-label="add"> 
                <RemoveIcon />
            </Fab>

        </div>)
}



export default Buttons;