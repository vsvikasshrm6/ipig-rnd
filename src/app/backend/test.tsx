"use server";
import { readFileSync } from "fs";
import path from "path";

const test = (pageNumber: number, filename: string) => {
  console.log("Hello From Backend");
  console.log("Processing Page number: ", pageNumber);
  console.log("Selected file: ", filename);

  const sampleTime = 5000;

  const totalSensors = 369;
  const activeSensors = 240;

  const bitConcat = 2;
  const batchSize = bitConcat * totalSensors * sampleTime;

  const valuesPerPage = totalSensors * sampleTime;
  const bytesPerPage = valuesPerPage * bitConcat;

  const filepath = path.join(process.cwd(), "public", "raw-data", filename);
  1;

  var buf = readFileSync(filepath);

  const startByte = (pageNumber - 1) * bytesPerPage;
  const pageBuf = buf.slice(startByte, startByte + bytesPerPage + bitConcat);

  const convertVal: any = [];
  let count = 0;

  // to check pagination:-
  // for(let i =0 ; i<(batchSize/bitConcat)+1 ; i++){
  for (let i = 0; i < batchSize / bitConcat; i++) {
    let val = "";
    for (let j = 0; j < bitConcat; j++) {
      val = pageBuf[count].toString(16).padStart(2, "0") + val;
      count = count + 1;
    }
    let temp = parseInt(val, 16);
    convertVal.push(temp);
  }

  // console.log(convertVal[convertVal.length-1]); // first elemnt of next page
  // console.log(convertVal[convertVal.length-2]); // last element of first page (always 1792 for soem reason)

  console.log(convertVal);

  const imgArr: any = [];
  const chartArr: any = [];
  let count2 = 0;

  for (let i = 0; i < sampleTime; i++) {
    let temp1: any = {};
    let temp2: any = {};
    for (let j = 0; j < totalSensors; j++) {
      temp2["s" + (j + 1)] = convertVal[count2];

      // Reading 240 values and skipping 129

      if (j < 240) {
        temp1["s" + (j + 1)] = convertVal[count2];
      }

      count2++;
    }
    imgArr.push(temp1);
    chartArr.push(temp2);
  }

  return [imgArr, chartArr];
};

export default test;
