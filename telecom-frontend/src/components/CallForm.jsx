import React, { useState, useEffect } from "react";
import "../styles/CallForm.css";
import API from "../services/api";

function CallForm({
  loadRecords,
  selectedRecord,
  setSelectedRecord
}) {

  const [formData, setFormData] = useState({
    customerName: "",
    planName: "",
    startTime: "",
    durationSeconds: "",
    freeMinutes: "",
    peakCharge: "",
    offPeakCharge: "",
    totalCharge: ""
  });

  useEffect(() => {

    if (selectedRecord) {

      setFormData(selectedRecord);

    }

  }, [selectedRecord]);

  const handleChange = (e) => {

    const { name, value } = e.target;

    const updatedData = {

      ...formData,

      [name]: value

    };

    let peakRate = 0;
    let offPeakRate = 0;

    switch (updatedData.planName.toLowerCase()) {

      case "basic":
        peakRate = 2;
        offPeakRate = 1;
        break;

      case "gold":
        peakRate = 1.5;
        offPeakRate = 0.75;
        break;

      case "premium":
        peakRate = 1;
        offPeakRate = 0.5;
        break;

      default:
        peakRate = 0;
        offPeakRate = 0;

    }

    const duration = Number(updatedData.durationSeconds) || 0;
    const free = Number(updatedData.freeMinutes) || 0;

    const chargeableMinutes = Math.max(duration - free, 0);

    updatedData.peakCharge = (
      chargeableMinutes * peakRate
    ).toFixed(2);

    updatedData.offPeakCharge = (
      chargeableMinutes * offPeakRate
    ).toFixed(2);

    updatedData.totalCharge = (

      Number(updatedData.peakCharge) +
      Number(updatedData.offPeakCharge)

    ).toFixed(2);

    setFormData(updatedData);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (selectedRecord) {

        await API.put(
          `/calls/update/${selectedRecord.id}`,
          formData
        );

        alert("Record Updated Successfully");

      } else {

        await API.post("/calls/save", formData);

        alert("Record Saved Successfully");

      }

      loadRecords();

      setSelectedRecord(null);

      setFormData({

        customerName: "",
        planName: "",
        startTime: "",
        durationSeconds: "",
        freeMinutes: "",
        peakCharge: "",
        offPeakCharge: "",
        totalCharge: ""

      });

    } catch (error) {

      console.error(error);

      alert("Operation Failed");

    }

  };

  return (

    <div className="form-container">

      <h2>

        {selectedRecord ? "Edit Call Record" : "Add Call Record"}

      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="planName"
          placeholder="Plan Name"
          value={formData.planName}
          onChange={handleChange}
        />

        <input
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
        />

        <input
          type="number"
          name="durationSeconds"
          placeholder="Duration (Minutes)"
          value={formData.durationSeconds}
          onChange={handleChange}
        />

        <input
          type="number"
          name="freeMinutes"
          placeholder="Free Minutes"
          value={formData.freeMinutes}
          onChange={handleChange}
        />

        <input
          type="number"
          name="peakCharge"
          value={formData.peakCharge}
          readOnly
        />

        <input
          type="number"
          name="offPeakCharge"
          value={formData.offPeakCharge}
          readOnly
        />

        <input
          type="number"
          name="totalCharge"
          value={formData.totalCharge}
          readOnly
        />

        <button type="submit">

          {selectedRecord ? "Update Record" : "Save Record"}

        </button>

      </form>

    </div>

  );

}

export default CallForm;