import express from "express";
import cors from "cors";
import multer from "multer";
import csvToJson from "convert-csv-to-json";
const storage = multer.memoryStorage();
const upload = multer({ storage });

let userData: Array<Record<string, string>> = [];
const app = express();
app.use(cors());
app.post("/api/files", upload.single("file"), async (req, res) => {
  // 1.- Extract file from request
  const { file } = req;
  // 2.- Validate that we have the file
  if (!file) {
    return res.status(500).json({ message: "File is required" });
  }
  // 3.- Validate the mimetype (csv)
  if (file.mimetype !== "text/csv") {
    return res.status(500).json({ message: "File must be CSV" });
  }
  try {
    // 4.- Transform the file (buffer) to string
    const result = file.buffer.toString("utf-8");
    console.log(result);
    // 5.- Tranform CSV string to JSON
    // 6.- Save the JSON to db (or memory)
    userData = csvToJson.fieldDelimiter(",").csvStringToJson(result);
  } catch (error) {
    return res.status(500).json({ message: "Error parsing the file" });
  }
  // 7.- Return 200 with the message and the JSON
  return res
    .status(200)
    .json({ message: "File uploaded successfully", data: userData });
});
app.get("/api/users", async (req, res) => {
  // 1.- Extract the query param `q` from the request
  const { q } = req.query;
  // 2.- Validate that we have the query param
  if (!q) {
    return res.status(500).json({ message: "Query param `q` is required" });
  }
  if (Array.isArray(q)) {
    return res
      .status(500)
      .json({ message: "Query param `q` must be a string" });
  }
  // 3.- Filter the data from the db (or memory) based on the query param
  const search = q.toString().toLowerCase();
  const filteredData = userData.filter((row) => {
    return Object.values(row).some((value) =>
      value.toLowerCase().includes(search)
    );
  });
  // 4.- Return 200 with the filtered data
  return res.status(200).json({ data: filteredData });
});

app.listen(3000, () => {
  console.log("Server is listening on port 3000...");
});
