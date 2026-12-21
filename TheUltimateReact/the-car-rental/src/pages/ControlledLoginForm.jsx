import { useState } from "react";

function ControlledLoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!values.email) newErrors.email = "Email required";
    if (values.password.length < 6) newErrors.password = "Min 6 characters";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length === 0) {
      console.log(values); // { email: "...", password: "..." }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" 
        value={values.email} onChange={handleChange} />
      {errors.email && <p>{errors.email}</p>}

      <input type="password" name="password" 
        value={values.password} onChange={handleChange} />
      {errors.password && <p>{errors.password}</p>}

      <button type="submit">Login</button>
    </form>
  );
}
