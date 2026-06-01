import { useState } from "react";
import api from "../services/api";

function Department() {
  const [departmentName, setDepartmentName] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/departments", {
      departmentName,
    });

    alert("Department Added");
    setDepartmentName("");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Department Form</h2>

      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="Department Name"
          value={departmentName}
          onChange={(e) =>
            setDepartmentName(e.target.value)
          }
          className="border p-2 mr-2"
        />

        <button className="bg-green-600 text-white p-2">
          Save
        </button>
      </form>
    </div>
  );
}

export default Department;