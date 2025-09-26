import React, { useState } from "react";
import RecordForm from "../components/RecordForm";
import RecordList from "../components/RecordList";

const RecordPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRecordSaved = () => {
    setRefreshKey((prev) => prev + 1); // triggers RecordList reload
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-10">
      <RecordForm onRecordSaved={handleRecordSaved} />
      <RecordList refreshKey={refreshKey} />
    </div>
  );
};

export default RecordPage;
