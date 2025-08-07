import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { exec } from "child_process";
import util from "util";

const execPromise = util.promisify(exec);

export async function POST(request: NextRequest) {
  try {
    const { imageData, rawData } = await request.json();
    const publicDir = path.join(process.cwd(), "public");
    console.log(publicDir);

    const graphingDir = path.join(publicDir, "graphing");
    const imagePath = path.join(graphingDir, "imageData.js");
    const rawPath = path.join(graphingDir, "rawData.js");

    await fs.writeFile(
      imagePath,
      `const imageData = ${JSON.stringify(
        imageData
      )};\n\nexport default imageData;`
    );
    await fs.writeFile(
      rawPath,
      `const rawData = ${JSON.stringify(rawData)};\n\nexport default rawData;`
    );

    const convertPath = path.join(graphingDir, "converter.js");
    const { stdout, stderr } = await execPromise(`Node ${convertPath}`);
    if (stderr) {
      console.error("Converter script error:", stderr);
    }
    console.log("Converter script output:", stdout);

    return NextResponse.json({
      message:
        "Files created, written, and converter script executed successfully",
    });
  } catch (error) {
    console.error("Error in operation: ", error);
    return NextResponse.json(
      { error: "Failed to create/write files" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const publicDir = path.join(process.cwd(), "public");
    const graphingDir = path.join(publicDir, "graphing");
    const rawPath = path.join(graphingDir, "rawData.js");

    const fileContents = await fs.readFile(rawPath, "utf8");

    // Extract the JSON data from the file contents
    const match = fileContents.match(
      /const rawData = (.*?);\s*export default rawData;/s
    );
    if (!match) {
      throw new Error("Failed to parse rawData.js");
    }

    const rawData = JSON.parse(match[1]);

    return NextResponse.json(rawData);
  } catch (error) {
    console.error("Error reading raw data:", error);
    return NextResponse.json(
      { error: "Unable to fetch raw data" },
      { status: 500 }
    );
  }
}
