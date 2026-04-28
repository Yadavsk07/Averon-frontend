import { useState } from "react";

const initialValues = {
  name: "",
  phone: "",
  email: "",
  location: "",
  service: "",
  budget: "",
  message: ""
};

const services = [
  { value: "kitchen", label: "Modular Kitchen" },
  { value: "bedroom", label: "Bedroom" },
  { value: "living-room", label: "Living Room" },
  { value: "wardrobe", label: "Wardrobe" },
  { value: "full-home", label: "Full Home Interiors" }
];

const budgets = [
  { value: "1L-3L", label: "Rs 1L - 3L" },
  { value: "3L-5L", label: "Rs 3L - 5L" },
  { value: "5L-10L", label: "Rs 5L - 10L" },
  { value: "10L+", label: "Rs 10L+" }
];

function ConsultationForm({ compact = false, onSuccess, showToast }) {
  const [formValues, setFormValues] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

    try {
      const response = await fetch(`${apiBaseUrl}/consultations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formValues)
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || payload.error || "Unable to book consultation.");
      }

      setFormValues(initialValues);
      showToast?.("Consultation request sent successfully.", "success");
      onSuccess?.(payload);
    } catch (error) {
      const message =
        error.message === "Failed to fetch"
          ? "Unable to reach the backend. Start the Node server and verify the API URL."
          : error.message;
      showToast?.(message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={`consultation-form ${compact ? "consultation-form--compact" : ""}`} onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Full Name</span>
          <input
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formValues.name}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Phone Number</span>
          <input
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formValues.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Email Address</span>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formValues.email}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span>City / Location</span>
          <input
            name="location"
            type="text"
            placeholder="e.g. Bangalore"
            value={formValues.location}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Service Required</span>
          <select name="service" value={formValues.service} onChange={handleChange} required>
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Budget Range</span>
          <select name="budget" value={formValues.budget} onChange={handleChange} required>
            <option value="">Select budget</option>
            {budgets.map((budget) => (
              <option key={budget.value} value={budget.value}>
                {budget.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--full">
          <span>Project Details</span>
          <textarea
            name="message"
            rows={compact ? 4 : 5}
            placeholder="Tell us a bit about your room, goals, timeline, or ideas."
            value={formValues.message}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <button className="button button--primary button--full" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending Request..." : "Submit Consultation Request"}
      </button>
    </form>
  );
}

export default ConsultationForm;
