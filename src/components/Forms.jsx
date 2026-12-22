import React, { useState } from 'react';

function Forms() {
 
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
        setSubmitted({
        [e.target.name]: e.target.value
        });
  }

  function handleForm(e){
    e.preventDefault();
  }

  return (
    <>
      <form onSubmit={handleForm}>
        <input
          type="text"
          placeholder="Enter User Name"
          name="email"
          onChange={handleSubmit}
        />
        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          onChange={handleSubmit}
        />
        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div>
          <span>{submitted.email}</span>
          <span>{submitted.password}</span>
        </div>
      )}
    </>
  );
}

export default Forms;
