import React from "react";
import responses from "../data";

function Responses() {
  return (
    <div className="card">
      <h2>All Responses</h2>
      <table className="response-table">
        <thead>
          <tr>
            <th>Response ID</th>
            <th>Name</th>
            <th>Modified</th>
            <th>Completed</th>
          </tr>
        </thead>
        <tbody>
          {responses.map((res, idx) => (
            <tr key={idx}>
              <td>View Response #{idx + 1}</td>
              <td>{res.name}</td>
              <td>{res.date}</td>
              <td>{res.completed ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Responses;
