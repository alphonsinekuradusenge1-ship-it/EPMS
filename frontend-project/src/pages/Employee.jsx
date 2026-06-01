import { useState } from "react";
import api from "../services/api";

function Employee() {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    address: "",
    position: "",
    telephone: "",
    gender: "",
    hiredDate: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/employees", employee);

    alert("Employee Added");

    setEmployee({
      firstName: "",
      lastName: "",
      address: "",
      position: "",
      telephone: "",
      gender: "",
      hiredDate: "",
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Employee Form</h2>

      <form onSubmit={submit} className="grid gap-3">
        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="position"
          placeholder="Position"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="telephone"
          placeholder="Telephone"
          onChange={handleChange}
          className="border p-2"
        />

        <select
          name="gender"
          onChange={handleChange}
          className="border p-2"
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="date"
          name="hiredDate"
          onChange={handleChange}
          className="border p-2"
        />

        <button className="bg-green-600 text-white p-2">
          Save Employee
        </button>
      </form>
    </div>
  );
}

export default Employee;