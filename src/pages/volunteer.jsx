import React, { useState, useRef } from "react";
import "./Form.css";

const API_BASE_URL = "https://anubifoundation.org";

const APPLICANT_TYPES = [
  "Individual Volunteer",
  "Organization/Institution",
  "Corporate Partner",
  "Development Partner/NGO",
  "Sponsor/Donor",
  "Other",
];

const AREAS_OF_INTEREST = [
  "Education Support",
  "Sports Development",
  "Healthcare & Medical Outreach",
  "Community Development",
  "Environmental Conservation",
  "Human Rights & Advocacy",
  "Child Protection",
  "Youth Mentorship",
  "Fundraising",
  "Communication & Media",
  "Finance & Administration",
  "ICT & Digital Support",
  "Research & Monitoring",
  "Other",
];

const SUPPORT_TYPES = [
  "Volunteer my time",
  "Professional expertise",
  "Financial support",
  "Donate goods/equipment",
  "Training & mentorship",
  "Sponsorship",
  "Partnership on projects",
  "Technical assistance",
  "Resource mobilization",
  "Other",
];

const Volunteer = () => {
  const [formData, setFormData] = useState({
    applicantType: "",
    applicantTypeOther: "",
    applicantName: "",
    contactPerson: "",
    idNumber: "",
    registrationNumber: "",
    country: "",
    county: "",
    postalAddress: "",
    telephone: "",
    email: "",
    areasOfInterest: [],
    areasOfInterestOther: "",
    supportTypes: [],
    supportTypesOther: "",
    experience: "",
    refName: "",
    refTelephone: "",
    refRelationship: "",
    declarationAccurate: false,
    declarationConsent: false,
    declarationContact: false,
  });

  const [hasScrolledPrivacy, setHasScrolledPrivacy] = useState(false);
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);

  // stage: 'form' -> 'submitting' -> 'success' | 'error'
  const [stage, setStage] = useState("form");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleArrayValue = (field, value) => {
    setFormData((prev) => {
      const current = prev[field];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const handlePrivacyScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (scrollHeight - scrollTop - clientHeight < 10) {
      setHasScrolledPrivacy(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.applicantType) {
      alert("Please tell us how you are applying.");
      return;
    }
    if (!formData.applicantName.trim()) {
      alert("Please provide the applicant/organization name.");
      return;
    }
    if (!formData.country.trim() || !formData.county.trim() || !formData.telephone.trim() || !formData.email.trim()) {
      alert("Please complete country, county, telephone, and email.");
      return;
    }
    if (formData.areasOfInterest.length === 0) {
      alert("Please select at least one area of interest.");
      return;
    }
    if (formData.supportTypes.length === 0) {
      alert("Please select at least one way you'd like to support.");
      return;
    }
    if (!formData.declarationAccurate || !formData.declarationConsent || !formData.declarationContact) {
      alert("Please confirm all three statements in the Declaration & Consent section.");
      return;
    }
    if (!agreedPrivacy) {
      alert("Please scroll through and accept the Privacy Notice before submitting.");
      return;
    }

    setStage("submitting");

    try {
      const res = await fetch(`${API_BASE_URL}/volunteer.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, agreedPrivacy }),
      });
      const data = await res.json();

      if (!data.success) {
        setErrorMessage(data.message || "Something went wrong. Please try again.");
        setStage("error");
        return;
      }

      setStage("success");
    } catch (err) {
      setErrorMessage("Could not reach the server. Please check your connection and try again.");
      setStage("error");
    }
  };

  const handleRetry = () => {
    setStage("form");
    setErrorMessage("");
  };

  // ---- Submitting ----
  if (stage === "submitting") {
    return (
      <div className="form-container">
        <h2>Submitting Your Application...</h2>
        <div className="payment-box">
          <p><em>Please wait while we send your application to Anubi Foundation CBO.</em></p>
        </div>
      </div>
    );
  }

  // ---- Success ----
  if (stage === "success") {
    return (
      <div className="form-container">
        <h2>Application Received!</h2>
        <div className="payment-box">
          <p>Thank you for your interest in supporting Anubi Foundation CBO.</p>
          <p>
            Submission of this form does not automatically constitute acceptance as a
            volunteer or partner. Our team will review your application against our current
            needs and available opportunities, and will reach out to you using the contact
            details you provided.
          </p>
        </div>
      </div>
    );
  }

  // ---- Error ----
  if (stage === "error") {
    return (
      <div className="form-container">
        <h2>Could Not Submit Application</h2>
        <div className="payment-box error-box">
          <p>{errorMessage}</p>
        </div>
        <button onClick={handleRetry}>Try Again</button>
      </div>
    );
  }

  // ---- Main form ----
  return (
    <div className="form-container">
      <h2>Anubi Foundation Community-Based Organization</h2>
      <p className="form-subtitle">Volunteer &amp; Partnership Registration Form</p>
      <p className="form-tagline">Building Tomorrow Together</p>

      <p>
        Thank you for your interest in supporting Anubi Foundation CBO. We value
        individuals and organizations who share our commitment to empowering communities
        through education, sports, advocacy, healthcare and sustainable community
        development.
      </p>
      <p>
        Kindly complete this form. All information provided will be treated with utmost
        confidentiality.
      </p>

      {errorMessage && <div className="error-box">{errorMessage}</div>}

      <form onSubmit={handleSubmit}>

        {/* ---- SECTION A ---- */}
        <h3 className="section-title">Section A: Applicant Information</h3>

        <p className="field-label">1. Are you applying as?</p>
        <div className="checkbox-grid">
          {APPLICANT_TYPES.map((type) => (
            <label key={type} className="checkbox-label">
              <input
                type="radio"
                name="applicantType"
                value={type}
                checked={formData.applicantType === type}
                onChange={handleChange}
              />
              {type}
            </label>
          ))}
        </div>
        {formData.applicantType === "Other" && (
          <input
            type="text"
            name="applicantTypeOther"
            value={formData.applicantTypeOther}
            onChange={handleChange}
            placeholder="Please specify"
            className="other-input"
          />
        )}

        <label>
          2. Name of Applicant/Organization
          <input type="text" name="applicantName" value={formData.applicantName} onChange={handleChange} required />
        </label>

        <label>
          3. Contact Person (for organizations)
          <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange} />
        </label>

        <label>
          4. ID/Passport Number (individuals)
          <input type="text" name="idNumber" value={formData.idNumber} onChange={handleChange} />
        </label>

        <label>
          5. Registration Number (organizations)
          <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} />
        </label>

        <label>
          6. Country
          <input type="text" name="country" value={formData.country} onChange={handleChange} required />
        </label>

        <label>
          7. County
          <input type="text" name="county" value={formData.county} onChange={handleChange} required />
        </label>

        <label>
          8. Postal Address
          <input type="text" name="postalAddress" value={formData.postalAddress} onChange={handleChange} />
        </label>

        <label>
          9. Telephone Number
          <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="07XXXXXXXX" required />
        </label>

        <label>
          10. Email Address
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </label>

        {/* ---- SECTION B ---- */}
        <h3 className="section-title">Section B: Areas of Interest</h3>
        <p className="field-label">Which area(s) would you like to support?</p>
        <div className="checkbox-grid">
          {AREAS_OF_INTEREST.map((area) => (
            <label key={area} className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.areasOfInterest.includes(area)}
                onChange={() => toggleArrayValue("areasOfInterest", area)}
              />
              {area}
            </label>
          ))}
        </div>
        {formData.areasOfInterest.includes("Other") && (
          <input
            type="text"
            name="areasOfInterestOther"
            value={formData.areasOfInterestOther}
            onChange={handleChange}
            placeholder="Please specify"
            className="other-input"
          />
        )}

        {/* ---- SECTION C ---- */}
        <h3 className="section-title">Section C: How Would You Like to Support?</h3>
        <p className="field-label">Please select all that apply.</p>
        <div className="checkbox-grid">
          {SUPPORT_TYPES.map((type) => (
            <label key={type} className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.supportTypes.includes(type)}
                onChange={() => toggleArrayValue("supportTypes", type)}
              />
              {type}
            </label>
          ))}
        </div>
        {formData.supportTypes.includes("Other") && (
          <input
            type="text"
            name="supportTypesOther"
            value={formData.supportTypesOther}
            onChange={handleChange}
            placeholder="Please specify"
            className="other-input"
          />
        )}

        {/* ---- SECTION D ---- */}
        <h3 className="section-title">Section D: Experience &amp; Skills</h3>
        <label>
          Briefly describe your professional background, skills, experience, or services
          you wish to offer.
          <textarea
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            rows={5}
          />
        </label>

        {/* ---- SECTION G ---- */}
        <h3 className="section-title">Section G: References (Optional)</h3>
        <p className="field-label">Reference 1</p>
        <label>
          Name
          <input type="text" name="refName" value={formData.refName} onChange={handleChange} />
        </label>
        <label>
          Telephone
          <input type="tel" name="refTelephone" value={formData.refTelephone} onChange={handleChange} />
        </label>
        <label>
          Relationship
          <input type="text" name="refRelationship" value={formData.refRelationship} onChange={handleChange} />
        </label>

        {/* ---- SECTION H: PRIVACY NOTICE ---- */}
        <h3 className="section-title">Section H: Privacy Notice</h3>
        <div className="privacy-notice-section">
          <p className="privacy-notice-intro">
            Please review our Privacy Notice below. You must read to the bottom of the
            notice before you can accept:
          </p>

          <div className="privacy-notice-box" onScroll={handlePrivacyScroll}>
            <p>
              Anubi Foundation CBO collects and processes personal information solely for
              volunteer and partnership administration, communication, program
              implementation and compliance with applicable legal requirements.
            </p>
            <p>
              Your information will be kept confidential and will not be shared with third
              parties except where required by law, with your consent, or where necessary
              for the legitimate operations of the Foundation.
            </p>
            <p>
              Reasonable measures will be taken to safeguard your information in accordance
              with the applicable data protection laws of Kenya.
            </p>
          </div>

          <p className="privacy-notice-footer">
            By clicking "Accept," you accept our Privacy Notice. You can read it again at
            any time before completing your submission.
          </p>

          <div className="privacy-notice-accept-row">
            {agreedPrivacy ? (
              <span className="privacy-notice-accepted">Accepted ✓</span>
            ) : (
              <button
                type="button"
                className="privacy-notice-accept-btn"
                disabled={!hasScrolledPrivacy}
                onClick={() => setAgreedPrivacy(true)}
              >
                Accept
              </button>
            )}
          </div>
        </div>

        {/* ---- SECTION I: DECLARATION & CONSENT ---- */}
        <h3 className="section-title">Section I: Declaration &amp; Consent</h3>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="declarationAccurate"
            checked={formData.declarationAccurate}
            onChange={handleChange}
          />
          I certify that the information provided in this application is true and accurate.
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="declarationConsent"
            checked={formData.declarationConsent}
            onChange={handleChange}
          />
          I consent to the collection, storage and processing of my personal information by
          Anubi Foundation CBO for volunteer and partnership management purposes.
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="declarationContact"
            checked={formData.declarationContact}
            onChange={handleChange}
          />
          I agree to be contacted regarding volunteer opportunities, partnership
          initiatives, community programs and Foundation events.
        </label>

        <p className="form-disclaimer">
          <strong>Disclaimer:</strong> Submission of this form does not automatically
          constitute acceptance as a volunteer or partner. Applications will be reviewed
          based on the Foundation's needs, policies and available opportunities. Anubi
          Foundation CBO reserves the right to accept or decline any application without
          obligation to provide reasons.
        </p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Volunteer;