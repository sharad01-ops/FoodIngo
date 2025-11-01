import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
  const [credential, setCredential] = useState({ name: "", email: "", password: "",phone:"", location: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredential({
      ...credential,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/createuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credential)
    });

    // Handle the response if needed
    const data = await response.json();
    console.log(data);

    if(!data.success){
      alert("enter valid credentials");
    }
  };

  return (
    <>
      <div className='container'>
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={credential.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Field */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={credential.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Field */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={credential.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Field */}
          <div className="mb-3">
            <label htmlFor="phone" className="form-label">Phone</label>
            <input
              type="tel"
              className="form-control"
              id="phone"
              name="phone"
              value={credential.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Location Field */}
          <div className="mb-3">
            <label htmlFor="location" className="form-label">Location</label>
            <input
              type="text"
              className="form-control"
              id="location"
              name="location"
              value={credential.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="rememberMe" />
            <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
          </div>
          
          <button type="submit" className="me-3 btn btn-primary">Submit</button>
          <Link to='/login' className="ms-3 btn btn-danger">Already a User</Link>
        </form>
      </div>
    </>
  );
};

export default Signup;