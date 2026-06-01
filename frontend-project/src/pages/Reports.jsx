import { useState } from "react";
import api from "../services/api";

function Reports() {
  const [data, setData] = useState([]);

  const getReport = async (type) => {
    try {
      const res = await api.get(`/reports/${type}`);
      setData(res.data);
    } catch (err) {
      console.log("Report Error:", err);
      setData([]);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Reports</h1>

      <div className="flex gap-3 mb-5">
        <button
          onClick={() => getReport("daily")}
          className="bg-blue-600 text-white px-4 py-2"
        >
          Daily Report
        </button>

        <button
          onClick={() => getReport("weekly")}
          className="bg-green-600 text-white px-4 py-2"
        >
          Weekly Report
        </button>

        <button
          onClick={() => getReport("monthly")}
          className="bg-purple-600 text-white px-4 py-2"
        >
          Monthly Report
        </button>
      </div>

      <table className="border w-full">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Gross</th>
            <th>Net</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((item) => (
              <tr key={item.salaryId}>
                <td>{item.salaryId}</td>
                <td>{item.employeeNumber}</td>
                <td>{item.grossSalary}</td>
                <td>{item.netSalary}</td>
                <td>{item.monthOfPayment}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;