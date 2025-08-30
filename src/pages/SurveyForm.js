import React, { useState } from "react";

function SurveyForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    reason: "",
    hours: "",
    customReason: "",
    customHours: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Survey submitted!");
    console.log(form);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Fullstack-Java-Registration</h2>

      <label>Your Name *</label>
      <input type="text" name="name" value={form.name} onChange={handleChange} required />

      <label>Your Wipro Email ID *</label>
      <input type="email" name="email" value={form.email} onChange={handleChange} required />

      <label>Reason for interest in Java Fullstack program *</label>
      <div>
        <input type="radio" name="reason" value="Digital projects" onChange={handleChange} /> I want to get into Digital projects <br />
        <input type="radio" name="reason" value="Newer Java skills" onChange={handleChange} /> Strengthen my expertise in newer skills in Java technologies <br />
        <input type="radio" name="reason" value="Career in Java" onChange={handleChange} /> Build a career in Java space <br />
        <input type="radio" name="reason" value="Other" onChange={handleChange} /> Specify your own value: 
        <input type="text" name="customReason" value={form.customReason} onChange={handleChange} />
      </div>

      <label>How many hours in a week are you ready to dedicate? *</label>
      <div>
        <input type="radio" name="hours" value="2" onChange={handleChange} /> 2 hours a week <br />
        <input type="radio" name="hours" value="2-6" onChange={handleChange} /> 2 - 6 hours a week <br />
        <input type="radio" name="hours" value="6+" onChange={handleChange} /> Greater than 6 hours <br />
        <input type="radio" name="hours" value="Other" onChange={handleChange} /> Specify your own value: 
        <input type="text" name="customHours" value={form.customHours} onChange={handleChange} />
      </div>

      <label>Today's Date *</label>
      <input type="date" name="date" value={form.date} onChange={handleChange} required />

      <div className="buttons">
        <button type="submit">Finish</button>
        <button type="reset">Cancel</button>
      </div>
    </form>
  );
}

export default SurveyForm;
