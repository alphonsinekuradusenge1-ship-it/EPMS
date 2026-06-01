import { useEffect, useState } from "react";
import api from "../services/api";

function Salary() {
  const [salary, setSalary] = useState([]);
  const [form, setForm] = useState({
    employeeNumber: "",
    grossSalary: "",
    totalDeduction: "",
    netSalary: "",
    monthOfPayment: "",
  });

  const fetchSalary = async () => {
    const res = await api.get("/salaries");
    setSalary(res.data);
  };

  useEffect(() => {
    fetchSalary();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addSalary = async (e) => {
    e.preventDefault();

    await api.post("/salaries", form);

    fetchSalary();
  };

  const deleteSalary = async (id) => {
    await api.delete(`/salaries/${id}`);
    fetchSalary();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Salary Management</h2>

      <form onSubmit={addSalary} className="grid gap-2 mb-5">
        <input
          name="employeeNumber"
          placeholder="Employee Number"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="grossSalary"
          placeholder="Gross Salary"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="totalDeduction"
          placeholder="Total Deduction"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="netSalary"
          placeholder="Net Salary"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          type="date"
          name="monthOfPayment"
          onChange={handleChange}
          className="border p-2"
        />

        <button className="bg-green-600 text-white p-2">
          Save Salary
        </button>
      </form>

      <table className="border w-full">
        <thead>
          <tr>
            <th>ID</th>
            <th>Gross</th>
            <th>Deduction</th>
            <th>Net</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {salary.map((item) => (
            <tr key={item.salaryId}>
              <td>{item.salaryId}</td>
              <td>{item.grossSalary}</td>
              <td>{item.totalDeduction}</td>
              <td>{item.netSalary}</td>

              <td>
                <button
                  onClick={() =>
                    deleteSalary(item.salaryId)
                  }
                  className="bg-red-600 text-white px-2 py-1"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Salary;