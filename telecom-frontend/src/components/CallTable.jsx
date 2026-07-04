import React from "react";
import "../styles/CallTable.css";

function CallTable({ records, setSelectedRecord }) {

  return (

    <div className="table-container">

      <h2>📋 Billing Records</h2>

      <table>

        <thead>

          <tr>

            <th>ID</th>
            <th>Customer</th>
            <th>Plan</th>
            <th>Duration</th>
            <th>Peak</th>
            <th>Off Peak</th>
            <th>Total</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {records.map((record) => (

            <tr key={record.id}>

              <td>{record.id}</td>

              <td>{record.customerName}</td>

              <td>

                <span
                  className={`plan ${record.planName.toLowerCase()}`}
                >
                  {record.planName}
                </span>

              </td>

              <td>{record.durationSeconds}</td>

              <td>₹ {record.peakCharge}</td>

              <td>₹ {record.offPeakCharge}</td>

              <td className="total-charge">
                ₹ {record.totalCharge}
              </td>

              <td>

                <button
                  className="edit-btn"
                  onClick={() => setSelectedRecord(record)}
                >
                  ✏ Edit
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default CallTable;