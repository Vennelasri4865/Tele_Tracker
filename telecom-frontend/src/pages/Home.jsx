import React, { useState, useEffect } from "react";
import API from "../services/api";
import heroImage from "../assets/background.jpg";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CallForm from "../components/CallForm";
import CallTable from "../components/CallTable";
import SearchBar from "../components/Searchbar";

import "../styles/Home.css";

function Home() {

  const [search, setSearch] = useState("");
  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const response = await API.get("/calls/all");
      setRecords(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredRecords = records.filter((record) => {

    const text = search.toLowerCase();

    return (

      (record.customerName || "").toLowerCase().includes(text) ||

      (record.planName || "").toLowerCase().includes(text) ||

      (record.startTime || "").toLowerCase().includes(text) ||

      String(record.durationSeconds || "").includes(text) ||

      String(record.freeMinutes || "").includes(text) ||

      String(record.peakCharge || "").includes(text) ||

      String(record.offPeakCharge || "").includes(text) ||

      String(record.totalCharge || "").includes(text) ||

      String(record.id || "").includes(text)

    );

  });

  return (

    <div className="home">

      <Navbar />

      {/* Hero Section */}

      <section
        className="hero-section"
        id="home"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      >

        <div className="hero-overlay">

          <h1>
            Telecom
            <span> Billing System</span>
          </h1>

          <p>
            A complete Telecom Billing Management System for maintaining
            customer call records, calculating call charges automatically,
            generating accurate bills, tracking customer history, and
            managing telecom services efficiently using React,
            Spring Boot, and MySQL.
          </p>

        </div>

      </section>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="main-content">

        <div
          className="left-panel"
          id="form"
        >

          <CallForm
            loadRecords={loadRecords}
            selectedRecord={selectedRecord}
            setSelectedRecord={setSelectedRecord}
          />

        </div>

        <div
          className="right-panel"
          id="records"
        >

          <CallTable
            records={filteredRecords}
            setSelectedRecord={setSelectedRecord}
          />

        </div>

      </div>

      <Footer />

    </div>

  );

}

export default Home;