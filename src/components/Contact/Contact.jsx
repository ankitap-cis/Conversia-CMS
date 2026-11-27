'use client';

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import styles from "./Contact.module.css";

const requiredFields = [
  ["firstName", "First name", "Enter your first name."],
  ["lastName", "Last name", "Enter your last name."],
  ["email", "Work email", "Enter your work email."],
  ["company", "Company", "Enter your company name."],
  ["role", "Role or title", "Enter your role or title."],
  ["topic", "What would you like to discuss?", "Choose what you’d like to discuss."],
];

export default function Contact() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const intent = ["demo", "opportunity", "pricing"].includes(searchParams.get("intent") || "") ? searchParams.get("intent") : "";
  const rawSource = searchParams.get("source") || "";
  const rawSection = searchParams.get("section") || "";
  const source = rawSource.replace(/[^a-z0-9-]/gi, "").slice(0, 80);
  const section = rawSection.replace(/[^a-z0-9-]/gi, "").slice(0, 80);
  const serviceSections = ["platform-services", "ai-enablement-partner", "commercialization-support"];
  const topic = intent === "opportunity" && serviceSections.includes(section) ? "services" : intent;
  const plan = ["basic", "standard"].includes(searchParams.get("plan") || "") ? searchParams.get("plan") : "";
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fieldRefs = useRef({});
  const summaryRef = useRef(null);
  const formRef = useRef(null);

  const getLeadText = () => {
    if (intent === "demo") return "Tell us about your team and priorities. We’ll show you Conversia in action, focused on the workflows that matter most to you.";
    if (intent === "opportunity") return "Tell us about the priority you’re working on. We’ll explore where AI can help, whether or not Conversia turns out to be the right fit.";
    if (intent === "pricing") return "Tell us about your team and goals. We’ll walk you through Basic and Standard and recommend the right starting point.";
    return "Tell us what you’re working on. We’ll set up a confidential, technology-agnostic conversation about where AI can strengthen your team’s execution.";
  };

  const validate = (form) => {
    const nextErrors = {};
    for (const [name, , exactError] of requiredFields) {
      if (!String(form.get(name) || "").trim()) nextErrors[name] = exactError;
    }
    const email = String(form.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      nextErrors.email = "Enter an email address like name@company.com.";
    }
    return nextErrors;
  };

  const validateField = (name) => {
    const value = fieldRefs.current[name]?.value || "";
    const exactError = requiredFields.find(([fieldName]) => fieldName === name)?.[2] || "";
    let error = "";

    if (!value.trim()) error = exactError;
    if (name === "email" && value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
      error = "Enter an email address like name@company.com.";
    }

    setErrors((current) => ({ ...current, [name]: error }));
    return error;
  };

  const handleSubmit = (event) => {
    event.preventEventDefault;
  };

  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get("companyWebsite")) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => {
        summaryRef.current?.focus();
        const firstInvalid = Object.keys(nextErrors)[0];
        fieldRefs.current[firstInvalid]?.focus();
      });
      return;
    }

    try {
      sessionStorage.setItem("cv-ty", JSON.stringify({
        firstName: form.get("firstName"),
        lastName: form.get("lastName"),
        email: form.get("email"),
      }));
    } catch {}

    setSubmitted(true);
    router.push("/contact/thank-you");
  };

  return (
    <section className={styles.contactPage}>
      <Container>
        <div className={styles.grid}>
          <div>
            <h1>Let’s talk about your commercial priority.</h1>
            <p className={styles.lead}>{getLeadText()}</p>
            {plan ? <span className={styles.badge}>Plan of interest: {plan === "basic" ? "Basic" : "Standard"}</span> : null}

            <ul className={styles.promise}>
              <li><Icon name="clock" />Reply within two business days</li>
              <li><Icon name="calendar" />30-minute conversation</li>
              <li><Icon name="lock" />Confidential and technology-agnostic</li>
            </ul>

            {submitted ? null : (
              <form className={styles.form} noValidate onSubmit={submit}>
                {Object.values(errors).filter(Boolean).length ? (
                  <div ref={summaryRef} tabIndex="-1" className={styles.errorSummary} role="alert">
                    Please check {Object.values(errors).filter(Boolean).length} {Object.values(errors).filter(Boolean).length === 1 ? "field" : "fields"}.
                  </div>
                ) : null}
                <div className={styles.row}>
                  <Field fieldRefs={fieldRefs} validateField={validateField} label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} maxLength={80} />
                  <Field fieldRefs={fieldRefs} validateField={validateField} label="Last name" name="lastName" autoComplete="family-name" error={errors.lastName} maxLength={80} />
                </div>
                <Field fieldRefs={fieldRefs} validateField={validateField} label="Work email" name="email" type="email" autoComplete="email" error={errors.email} maxLength={254} />
                <Field fieldRefs={fieldRefs} validateField={validateField} label="Company" name="company" autoComplete="organization" error={errors.company} maxLength={120} />
                <Field fieldRefs={fieldRefs} validateField={validateField} label="Role or title" name="role" autoComplete="organization-title" error={errors.role} maxLength={120} />

                <div className={styles.field}><label htmlFor="topic">What would you like to discuss?<span> (required)</span></label><select ref={(element) => { fieldRefs.current.topic = element; }} id="topic" name="topic" defaultValue={topic || ""} required aria-required="true" aria-invalid={Boolean(errors.topic)} onBlur={() => validateField("topic")}><option value="">Select a topic</option><option value="demo">See Conversia in action</option><option value="opportunity">Explore an AI or commercial opportunity</option><option value="pricing">Pricing</option><option value="services">Services or implementation support</option><option value="other">Something else</option></select>{errors.topic ? <p className={styles.error}>{errors.topic}</p> : null}</div>
                <div className={styles.field}><label htmlFor="message">What are you trying to accomplish?<span> (optional)</span></label><p className={styles.hint}>A sentence or two is plenty. For example: ramping a new team before a launch.</p><textarea id="message" name="message" rows="4" maxLength="2000" /></div>

                <input type="hidden" name="intent" value={intent} /><input type="hidden" name="source" value={source} /><input type="hidden" name="section" value={section} /><input type="hidden" name="plan" value={plan} />
                <div className={styles.honeypot} aria-hidden="true"><label htmlFor="companyWebsite">Leave this field empty</label><input id="companyWebsite" name="companyWebsite" tabIndex="-1" autoComplete="off" /></div>

                <p className={styles.consent}>Conversia AI uses the information you provide to respond to your request. See our <Link href="/privacy">Privacy Policy</Link>.</p>
                <button className="btn lg" type="submit">Start the Conversation</button>
              </form>
            )}
          </div>

          <aside className={styles.aside}>
            <h2>What happens next</h2>
            <ol className={styles.steps}>
              <li><span>01</span><div><h3>We read your note</h3><p>We review what you shared and come prepared. You’ll hear from us within two business days.</p></div></li>
              <li><span>02</span><div><h3>A 30-minute conversation</h3><p>A confidential, technology-agnostic discussion of your commercial priority, with Conversia in action if you’d like to see it.</p></div></li>
              <li><span>03</span><div><h3>A clear next step</h3><p>You leave with a practical view of where AI can help and what it would take to start.</p></div></li>
            </ol>

            <p className={styles.schedulingNote}>Prefer to pick a time now? You can book right after you submit.</p>

            <div className={styles.trustSection}>
              <p>Built for sensitive commercial work</p>
              <ul>
                {[["cloud", "AWS-hosted"], ["key-round", "Controlled access"], ["boxes", "Customer data isolated by organization"], ["lock", "Encryption protections"], ["shield-check", "Customer content is not used to train public models"]].map(([icon, label]) => (
                  <li key={label}><Icon name={icon} /><span>{label}</span></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

function Field({ fieldRefs, validateField, label, name, type = "text", autoComplete, error }) {
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{label}<span> (required)</span></label>
      <input
        ref={(element) => { fieldRefs.current[name] = element; }}
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        onBlur={() => validateField(name)}
      />
      {error ? <p className={styles.error}>{error}</p> : null}
    </div>
  );
}
