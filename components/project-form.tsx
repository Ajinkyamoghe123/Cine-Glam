"use client";

import { FormEvent, useEffect, useState } from "react";
import { industries, services } from "../lib/content";

type FormState = {
  name: string;
  company: string;
  industry: string;
  email: string;
  phone: string;
  requirements: string[];
  budget: string;
  brief: string;
};
type FormErrors = Partial<Record<keyof FormState, string>>;
const initialState: FormState = { name: "", company: "", industry: "", email: "", phone: "", requirements: [], budget: "", brief: "" };
const budgets = ["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1 lakh", "₹1–₹2.5 lakh", "Above ₹2.5 lakh", "Not sure yet"];

export function ProjectForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const service = services.find((item) => item.slug === slug);
    if (service) setValues((current) => ({ ...current, requirements: [service.title] }));
  }, []);

  const updateValue = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    if (!values.company.trim()) nextErrors.company = "Enter your business name.";
    if (!values.industry) nextErrors.industry = "Select your industry.";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (values.phone.trim() && !/^\+?[\d\s().-]{7,20}$/.test(values.phone.trim())) nextErrors.phone = "Enter a valid contact number.";
    if (!values.requirements.length) nextErrors.requirements = "Select at least one marketing requirement.";
    if (!values.budget) nextErrors.budget = "Select an estimated budget range.";
    if (values.brief.trim().length < 12) nextErrors.brief = "Tell us more about your business goals (at least 12 characters).";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("https://formsubmit.co/ajax/ajinkyamoghe2@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          industry: values.industry,
          email: values.email.trim(),
          phone: values.phone.trim(),
          requirements: values.requirements.join(", "),
          budget: values.budget,
          message: values.brief.trim(),
          _subject: "New CineGlam Media project enquiry",
          _template: "table",
        }),
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== "true")) throw new Error("Form submission failed");
      setSubmitted(true);
    } catch {
      setSubmitError("We couldn't send your enquiry. Please try again or email ajinkyamoghe2@gmail.com directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">Enquiry received</p>
        <h2>Thanks. We&apos;ll be in touch.</h2>
        <p>We&apos;ve received your brief and can use it to prepare for our conversation.</p>
        <button className="text-button" type="button" onClick={() => { setSubmitted(false); setValues(initialState); setErrors({}); }}>
          Send another enquiry <span aria-hidden="true">↗</span>
        </button>
      </div>
    );
  }

  const error = (field: keyof FormState) => errors[field] ? <p className="field-error" id={`${field}-error`} role="alert">{errors[field]}</p> : null;
  const a11y = (field: keyof FormState) => ({ "aria-invalid": Boolean(errors[field]), "aria-describedby": errors[field] ? `${field}-error` : undefined });

  return (
    <form className="project-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Contact name</label>
        <input id="name" name="name" autoComplete="name" required value={values.name} onChange={(e) => updateValue("name", e.target.value)} {...a11y("name")} />
        {error("name")}
      </div>
      <div className="form-field">
        <label htmlFor="company">Business name</label>
        <input id="company" name="company" autoComplete="organization" required value={values.company} onChange={(e) => updateValue("company", e.target.value)} {...a11y("company")} />
        {error("company")}
      </div>
      <div className="form-field form-field--full">
        <label htmlFor="industry">Industry</label>
        <select id="industry" name="industry" required value={values.industry} onChange={(e) => updateValue("industry", e.target.value)} {...a11y("industry")}>
          <option value="">Select your industry</option>
          {industries.map((industry) => <option key={industry.name}>{industry.name}</option>)}
          <option>Other</option>
        </select>
        {error("industry")}
      </div>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={(e) => updateValue("email", e.target.value)} {...a11y("email")} />
        {error("email")}
      </div>
      <div className="form-field">
        <label htmlFor="phone">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(e) => updateValue("phone", e.target.value)} {...a11y("phone")} />
        {error("phone")}
      </div>
      <fieldset className="form-field form-field--full requirement-field" aria-describedby={errors.requirements ? "requirements-error" : undefined}>
        <legend>Marketing requirements (select all that apply)</legend>
        <div className="requirement-options">
          {[...services.map((service) => service.title), "Not sure — need guidance"].map((requirement) => (
            <label key={requirement}>
              <input type="checkbox" name="requirements" value={requirement} checked={values.requirements.includes(requirement)}
                onChange={(e) => updateValue("requirements", e.target.checked ? [...values.requirements, requirement] : values.requirements.filter((item) => item !== requirement))} />
              <span>{requirement}</span>
            </label>
          ))}
        </div>
        {error("requirements")}
      </fieldset>
      <div className="form-field form-field--full">
        <label htmlFor="budget">Estimated budget range (INR)</label>
        <select id="budget" name="budget" required value={values.budget} onChange={(e) => updateValue("budget", e.target.value)} {...a11y("budget")}>
          <option value="">Select budget range</option>
          {budgets.map((budget) => <option key={budget}>{budget}</option>)}
        </select>
        {error("budget")}
      </div>
      <div className="form-field form-field--full">
        <label htmlFor="brief">Business goals & project brief</label>
        <textarea id="brief" name="brief" rows={5} required value={values.brief} onChange={(e) => updateValue("brief", e.target.value)} {...a11y("brief")} />
        {error("brief")}
      </div>
      <div className="form-actions form-field--full">
        {submitError && <p className="field-error" role="alert">{submitError}</p>}
        <button className="button button--ink" type="submit" disabled={submitting}>
          {submitting ? "Sending..." : "Send Enquiry"} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
