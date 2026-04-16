import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
  };

  return (
    <div className="container text-center my-5">
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit} className="w-50 mx-auto">

        <input
          className="form-control mb-3"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <button className="btn btn-success">Submit</button>

      </form>
    </div>
  );
}

export default Contact;