import React from "react";

function Admin() {
  const exportData = () => {
    alert("Exporting responses to spreadsheet...");
  };

  return (
    <div className="card">
      <h2>Admin Actions</h2>
      <button onClick={exportData}>Export to Spreadsheet</button>
    </div>
  );
}

export default Admin;
