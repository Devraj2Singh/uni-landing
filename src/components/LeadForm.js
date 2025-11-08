import React, { useState } from "react";

const initial = { fullName: "", email: "", phone: "", state: "", course: "", intake: "", consent: false };

const LeadForm = ({ pipedreamEndpoint, source }) => {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState(null);

  const validate = () => {
    if (!form.fullName || !form.email || !form.phone || !form.state || !form.course || !form.intake) return "Please fill all fields";
    if (!/^\d{10}$/.test(form.phone)) return "Phone must be 10 digits";
    if (!form.consent) return "Consent required";
    return null;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const err = validate();
    if (err) { setStatus({ type: "error", msg: err }); return; }

    try {
      const payload = {
        ...form,
        source,
        submittedAt: new Date().toISOString()
      };

      const res = await fetch(pipedreamEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Network response not ok");
      setStatus({ type: "success", msg: "Thanks! Your details were submitted." });
      setForm(initial);
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", msg: "Submit failed. Try again later." });
    }
  };

  return (
    <form onSubmit={submit} className="lead-form">
      <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone (10-digits)" value={form.phone} onChange={handleChange} />
      <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
      <input name="course" placeholder="Course Interested" value={form.course} onChange={handleChange} />
      <input name="intake" placeholder="Intake Year (e.g., 2026)" value={form.intake} onChange={handleChange} />
      <label className="consent">
        <input name="consent" type="checkbox" checked={form.consent} onChange={handleChange} /> I agree to be contacted.
      </label>

      <button type="submit" className="btn">Submit</button>

      {status && <div className={`status ${status.type}`}>{status.msg}</div>}
    </form>
  );
};

export default LeadForm;
