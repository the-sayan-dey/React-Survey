import React from "react";

function Home() {
  return (
    <div className="card">
      <table className="info-table">
        <tbody>
          <tr>
            <td>Survey Name:</td>
            <td>Fullstack-Java-Registration</td>
          </tr>
          <tr>
            <td>Survey Description:</td>
            <td>Fullstack-Java-Registration</td>
          </tr>
          <tr>
            <td>Time Created:</td>
            <td>6/14/2019 4:48 AM</td>
          </tr>
          <tr>
            <td>Number of Responses:</td>
            <td>1952</td>
          </tr>
        </tbody>
      </table>
      <p className="links">
        <a href="/responses">Show a graphical summary of responses</a> <br />
        <a href="/responses">Show all responses</a>
      </p>
    </div>
  );
}

export default Home;
