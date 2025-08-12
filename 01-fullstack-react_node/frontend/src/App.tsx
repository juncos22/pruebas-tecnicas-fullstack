import { useState } from "react";
import "./App.css";
import { uploadFile } from "./services/upload";
import { Toaster, toast } from "sonner";
import { type Data } from "./types";
import { Search } from "./steps/search";

const APP_STATUS = {
  IDLE: "idle",
  READY_UPLOAD: "ready_upload",
  UPLOADING: "uploading",
  READY_USAGE: "ready_usage",
  ERROR: "error",
} as const;
type AppStatus = (typeof APP_STATUS)[keyof typeof APP_STATUS];

const BUTTON_TEXT = {
  [APP_STATUS.READY_UPLOAD]: "Subir Archivo",
  [APP_STATUS.UPLOADING]: "Subiendo...",
  [APP_STATUS.ERROR]: "Reintentar",
};

function App() {
  const [appStatus, setAppStatus] = useState<AppStatus>(APP_STATUS.IDLE);
  const showButton =
    appStatus === APP_STATUS.READY_UPLOAD ||
    appStatus === APP_STATUS.UPLOADING ||
    appStatus === APP_STATUS.ERROR;
  const showInput = appStatus !== APP_STATUS.READY_USAGE;

  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<Data[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      setAppStatus(APP_STATUS.READY_UPLOAD);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (appStatus !== APP_STATUS.READY_UPLOAD || !file) {
      console.warn("Invalid app status for submission:", appStatus);
      return;
    }
    setAppStatus(APP_STATUS.UPLOADING);
    const [err, newData] = await uploadFile(file);
    console.log(newData);

    if (err) {
      setAppStatus(APP_STATUS.ERROR);
      toast.error(`Error: ${err.message}`);
      return;
    }
    setAppStatus(APP_STATUS.READY_USAGE);
    if (newData && newData.length) setData(newData);
    toast.success("Archivo subido correctamente");
  };
  return (
    <>
      <Toaster />
      <h1>Challenge: Upload CSV + Search</h1>
      {showInput && (
        <form onSubmit={handleSubmit} method="post">
          <label>
            <input
              type="file"
              name="file"
              accept=".csv"
              onChange={handleInputChange}
            />
          </label>

          {showButton && (
            <button disabled={appStatus === APP_STATUS.UPLOADING} type="submit">
              {BUTTON_TEXT[appStatus]}
            </button>
          )}
        </form>
      )}
      {appStatus === APP_STATUS.READY_USAGE && <Search initialData={data} />}
    </>
  );
}

export default App;
