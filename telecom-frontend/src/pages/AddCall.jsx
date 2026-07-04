import React from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CallForm from "../components/CallForm";

function AddCall() {

    return (

        <div>

            <Navbar />

            <h1
                style={{
                    textAlign: "center",
                    marginTop: "30px"
                }}
            >
                Add New Call Record
            </h1>

            <CallForm />

            <Footer />

        </div>

    );

}

export default AddCall;