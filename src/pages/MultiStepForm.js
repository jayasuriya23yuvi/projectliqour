import React, { useState } from "react";
import "./MultiStepForm.css";
import Header from "../components/Header";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    mobile: "",
    email: "",
    password: "",
    aadhar: "",
    otp: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Go next / previous
  const nextStep = () => {
    if (step === 1) {
      if (!formData.name || !formData.dob || !formData.mobile) {
        alert("Please fill all required fields in Step 1 ❌");
        return;
      }
    }
    if (step === 2) {
      if (!formData.aadhar || !formData.otp) {
        alert("Please enter Aadhaar and otp ❌");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);
  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  // Progress bar width
  const progress = (step / 3) * 100;
  return (
    <>
      <Header />
      <div className="form-wrapper">
        <div className="form-card">
          {/* Step indicator */}
          <div className="step-header">
            <span>Step {step} of 3</span>
            <span>
              {step === 1
                ? "Personal Information"
                : step === 2
                ? "Aadhaar Verification"
                : "Account Details"}
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}%` }}></div>
          </div>
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <>
                <h2>Create Your Customer Card</h2>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter the Name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="dob"
                  placeholder="Enter the DOB"
                  value={formData.dob}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="mobile"
                  placeholder="Enter the Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
                <button type="submit" className="btn" onClick={nextStep}>
                  Next
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h2>Aadhaar Verification</h2>
                <input
                  type="text"
                  name="aadhar"
                  placeholder="Enter Aadhaar Number"
                  value={formData.aadhar}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="otp"
                  placeholder="Enter OTP"
                  value={formData.otp}
                  onChange={handleChange}
                  required
                />
                <div className="btn-group">
                  <button type="button" className="btn" onClick={prevStep}>
                    Back
                  </button>
                  <button type="button" className="btn" onClick={nextStep}>
                    Next
                  </button>
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <h2>Your Card is Ready</h2>

                <div className="btn-group">
                  <button type="submit" className="btn" onClick={prevStep}>
                    Back
                  </button>
                  <button type="submit" className="btn">
                    Submit
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </>
  );
};

export default MultiStepForm;
