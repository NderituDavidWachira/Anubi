import React, { useState, useRef } from "react";
import "./Form.css";

const API_BASE_URL = "https://anubifoundation.org";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    idNumber: "",
    phoneNumber: "",
    county: "",
    declaration: false,
  });

  // Privacy Notice & Consent Statement — Accept becomes available once the
  // user has checked "I confirm..." above.
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);

  // stage: 'form' -> 'awaiting_payment' -> 'success' | 'failed'
  const [stage, setStage] = useState("form");
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pollIntervalRef = useRef(null);
  const pollAttemptsRef = useRef(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const stopPolling = () => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
  };

  const pollForPaymentStatus = (checkoutRequestId) => {
    pollAttemptsRef.current = 0;
    const maxAttempts = 30; // 30 x 4s = 2 minutes, matches typical STK push expiry

    pollIntervalRef.current = setInterval(async () => {
      pollAttemptsRef.current += 1;

      try {
        const res = await fetch(
          `${API_BASE_URL}/check_status.php?checkoutRequestId=${encodeURIComponent(checkoutRequestId)}`
        );
        const data = await res.json();

        if (data.success && data.status === "success") {
          stopPolling();
          setStage("success");
          setStatusMessage(`Payment confirmed! M-Pesa receipt: ${data.mpesaReceiptNumber}`);
        } else if (data.success && (data.status === "failed" || data.status === "cancelled")) {
          stopPolling();
          setStage("failed");
          setErrorMessage(data.message || "Payment was not completed. Please try again.");
        } else if (pollAttemptsRef.current >= maxAttempts) {
          stopPolling();
          setStage("failed");
          setErrorMessage("We didn't receive payment confirmation in time. If you completed the payment, contact us with your M-Pesa message as proof.");
        }
        // else: still pending, keep polling
      } catch (err) {
        // network hiccup — keep trying until maxAttempts
        if (pollAttemptsRef.current >= maxAttempts) {
          stopPolling();
          setStage("failed");
          setErrorMessage("Could not confirm payment status. Please contact us if you completed payment.");
        }
      }
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.declaration) {
      alert("You must confirm the declaration before submitting.");
      return;
    }

    if (!agreedPrivacy) {
      alert("Please accept the Privacy Notice and Consent Statement before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/register.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!data.success) {
        setErrorMessage(data.message || "Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setStage("awaiting_payment");
      setStatusMessage(data.message);
      setIsSubmitting(false);
      pollForPaymentStatus(data.checkoutRequestId);

    } catch (err) {
      setErrorMessage("Could not reach the server. Please check your connection and try again.");
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    stopPolling();
    setStage("form");
    setErrorMessage("");
    setStatusMessage("");
  };

  const handleJoinWhatsApp = () => {
  window.open("https://chat.whatsapp.com/INpksgc2R4VHp8cEsyZ9Pp?s=sh&p=a&ilr=4&amv=0", "_blank", "noopener,noreferrer");
};


  if (stage === "awaiting_payment") {
    return (
      <div className="form-container">
        <h2>Check Your Phone</h2>
        <div className="payment-box">
          <p>An M-Pesa prompt has been sent to <strong>{formData.phoneNumber}</strong>.</p>
          <p>Please enter your M-Pesa PIN to complete your Kshs. 200 membership registration.</p>
          <p><em>Waiting for confirmation...</em></p>
        </div>
      </div>
    );
  }

  if (stage === "success") {
    return (
      <div className="form-container">
        <h2>Welcome to Anubi Foundation CBO!</h2>
        <div className="payment-box">
          <p>{statusMessage}</p>
          <p>Your membership has been registered successfully.</p>
        </div>
        <button onClick={handleJoinWhatsApp}>Join WhatsApp Group</button>
      </div>
    );
  }
  if (stage === "failed") {
    return (
      <div className="form-container">
        <h2>Payment Not Completed</h2>
        <div className="payment-box error-box">
          <p>{errorMessage}</p>
        </div>
        <button onClick={handleRetry}>Try Again</button>
      </div>
    );
  }

  const canRegister = formData.declaration && agreedPrivacy && !isSubmitting;

 
  return (
    <div className="form-container">
      <h2>Anubi Foundation CBO Membership Registration Form</h2>
      <p>
        Thank you for your interest in joining Anubi Foundation CBO. Please complete the form
        below. Membership registration is subject to payment of a non-refundable
        registration fee of Kshs. 200, paid automatically via M-Pesa STK push.
      </p>

      {errorMessage && <div className="error-box">{errorMessage}</div>}

      <form onSubmit={handleSubmit}>
        <label>
          First Name:
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
        </label>

        <label>
          Last Name:
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
        </label>

        <label>
          ID/Passport Number:
          <input type="text" name="idNumber" value={formData.idNumber} onChange={handleChange} required />
        </label>

        <label>
          County:
          <input type="text" name="county" value={formData.county} onChange={handleChange} required />
        </label>

        <label>
          Phone Number:
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="07XXXXXXXX"
            required
          />
        </label>

        <label>
          Registration Amount:
          <input type="text" value="Kshs. 200" readOnly />
        </label>

        <label className="checkbox-label">
          <input type="checkbox" name="declaration" checked={formData.declaration} onChange={handleChange} required  onClick={() => setAgreedPrivacy(true)} />
          I confirm that the information provided is accurate and I agree to abide by the rules of Anubi Foundation CBO.
        </label>

        <div className="privacy-notice-section">
          <p className="privacy-notice-intro">
            Please review our Privacy Notice and Consent Statement below. Once you've
            checked "I confirm" above, you can accept it here:
          </p>

          <div className="privacy-notice-box">
            <p>
              Anubi Foundation CBO ("we", "us", "our") collects the personal
              information you provide in this form for the purpose of processing your
              membership registration and verifying your identity.
            </p>
            <p>
              We use your M-Pesa phone number only to initiate and confirm
              your registration payment. We do not store your M-Pesa PIN.
            </p>
            <p>
              We retain your information for as long as you remain a member,
              and for a reasonable period afterward as required for our records or by law.
              We do not sell your personal information to third parties.
            </p>
            <p>
              You have the right to request access to, correction of, or
              deletion of your personal information, subject to our legitimate operational
              and legal requirements.
            </p>
            <p>
              By accepting below, you consent to the collection, use, and
              processing of your personal information as described in this notice, in
              connection with your Anubi Foundation CBO membership registration.
            </p>
            <p>
              End of notice.
            </p>
          </div>

        </div>

        <button type="submit" disabled={!canRegister}>
          {isSubmitting ? "Sending payment request..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;