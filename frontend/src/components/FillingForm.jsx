import React, { useMemo, useState, useRef } from "react";
import VoiceInputButton from "./VoiceInputButton";


export default function FillingForm() {
  const [data, setData] = useState({});
  const [listening, setListening] = useState(false);
  const [buttonText, setButtonText] = useState("Start Listening");
  const focusedFieldRef = useRef(null);
  const recognitionRef = useRef(null);
  const setFocusedField = (field) => {
    focusedFieldRef.current = field;
  };
  

  const onChange = (e) => {
    const { name, type, value, checked, files, multiple } = e.target;
    let val = value;
    if (type === "checkbox") {
      if (e.target.dataset.group === "true") {
        const prev = new Set(data[name] || []);
        checked ? prev.add(value) : prev.delete(value);
        val = Array.from(prev);
      } else {
        val = checked;
      }
    }
    if (type === "file") {
      val = multiple ? Array.from(files).map((f) => f.name) : files?.[0]?.name || "";
    }
    setData((d) => ({ ...d, [name]: val }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    alert("Submitted! Check the JSON preview for values.");
  };

  const countries = useMemo(
    () => [
      "Ethiopia",
      "Kenya",
      "United States",
      "United Kingdom",
      "Germany",
      "India",
      "China",
      "Canada",
      "United Arab Emirates",
      "Australia",
    ],
    []
  );

  const idTypes = [
    { value: "passport", label: "Passport" },
    { value: "national_id", label: "National ID" },
    { value: "driver_license", label: "Driver's License" },
  ];

  const startListening = () => {
    if (listening) {
      // Stop listening if already listening
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setListening(false);
      setButtonText("Start Listening");
      return;
    }
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Speech Recognition API not supported in this browser.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      // Always use focusedFieldRef.current for the field
      if (focusedFieldRef.current) {
        setData((d) => ({ ...d, [focusedFieldRef.current]: transcript }));
      }
      setListening(false);
      setButtonText("Start Listening");
    };
    recognition.onend = () => {
      setListening(false);
      setButtonText("Start Listening");
    };
    recognition.onerror = () => {
      setListening(false);
      setButtonText("Start Listening");
    };
    recognitionRef.current = recognition;
    setListening(true);
    setButtonText("Listening...");
    recognition.start();
  };
  // Remove unused focusedField state
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
        <button
          type="button"
          className="fixed top-6 right-8 z-50 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition cursor-pointer"
          style={{ minWidth: 48 }}
          onClick={startListening}
        >
          <span role="img" aria-label="microphone">🎤</span> {buttonText}
        </button>
      <div className="mx-auto max-w-5xl p-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Universal Service Application Form</h1>
          <p className="text-gray-600 mt-2">
            A single, comprehensive example including most input types used in service/ID/passport-style applications.
          </p>
        </header>

        <form onSubmit={onSubmit} className="grid gap-6">
          {/* Applicant Information */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">1) Applicant Information</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="givenName" className="font-medium">Given Name(s)</label>
        <input
          id="givenName"
          name="givenName"
          value={data.givenName || ""}
          onChange={onChange}
          onFocus={() => setFocusedField("givenName")}
          required
          autoComplete="given-name"
          placeholder="Abebe"
          className="rounded-xl border p-3"
        />
              </div>
              <div className="grid gap-2">
                <label htmlFor="familyName" className="font-medium">Family Name</label>
                <input
                  id="familyName"
                  name="familyName"
                  value={data.familyName || ""}
                  onChange={onChange}
                  onFocus={() => setFocusedField("familyName")}
                  required
                  autoComplete="family-name"
                  placeholder="Kebede"
                  className="rounded-xl border p-3"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="otherNames" className="font-medium">Other Names / Alias (optional)</label>
                <input 
                id="otherNames" 
                name="otherNames" 
                value={data.otherNames || ""}
                onChange={onChange} 
                onFocus={() => setFocusedField("otherNames")}
                placeholder="Optional aliases" 
                autoComplete="additional-name"
                className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="dob" className="font-medium">Date of Birth</label>
                <input id="dob" name="dob" type="date" onChange={onChange} required className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="pob" className="font-medium">Place of Birth (City, Country)</label>
                <input 
                id="pob" 
                name="pob" 
                value={data.pob || ""}
                onChange={onChange} 
                onFocus={() => setFocusedField("pob")}
                placeholder="Addis Ababa, Ethiopia" 
                autoComplete="address-level2"
                className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label className="font-medium">Sex</label>
                <div className="flex items-center gap-6">
                  {[
                    { v: "male", l: "Male" },
                    { v: "female", l: "Female" },
                    { v: "unspecified", l: "Prefer not to say" },
                  ].map((o) => (
                    <label key={o.v} className="inline-flex items-center gap-2">
                      <input type="radio" name="sex" value={o.v} onChange={onChange} required />
                      <span>{o.l}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid gap-2">
                <label 
                htmlFor="maritalStatus" 
                className="font-medium">Marital Status</label>
                <select id="maritalStatus" name="maritalStatus" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  <option>Single</option>
                  <option>Married</option>
                  <option>Divorced</option>
                  <option>Widowed</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="nationality" className="font-medium">Nationality</label>
                <select id="nationality" name="nationality" onChange={onChange} required className="rounded-xl border p-3">
                  <option value="">Select country...</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          {/* Contact & Address */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">2) Contact & Address</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="email" className="font-medium">Email</label>
                <input 
                id="email" 
                onChange={onChange}
                onFocus={() => setFocusedField("email")}
                value={data.email || ""}
                name="email" 
                type="email" 
                autoComplete="email" 
                placeholder="you@example.com" 
                 
                required className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="phone" className="font-medium">Primary Phone</label>
                <input id="phone"
                onFocus={() => setFocusedField("phone")}
                value={data.phone || ""}
                name="phone" type="tel" inputMode="tel" placeholder="+251 9XX XXX XXX" onChange={onChange} required className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="address1" className="font-medium">Address Line 1</label>
                <input id="address1"
                onFocus={() => setFocusedField("address1")}
                value={data.address1 || ""}
                name="address1" autoComplete="address-line1" onChange={onChange} placeholder="House/Building, Street" className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="address2" className="font-medium">Address Line 2 (optional)</label>
                <input id="address2"
                onFocus={() => setFocusedField("address2")}
                value={data.address2 || ""}
                name="address2" autoComplete="address-line2" onChange={onChange} placeholder="Neighborhood, Apartment, etc." className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="city" className="font-medium">City</label>
                <input id="city"
                onFocus={() => setFocusedField("city")}
                value={data.city || ""}
                name="city" autoComplete="address-level2" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="state" className="font-medium">State/Region</label>
                <input id="state"
                onFocus={() => setFocusedField("state")}
                value={data.state || ""}
                name="state" autoComplete="address-level1" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="postal" className="font-medium">Postal/ZIP Code</label>
                <input id="postal"
                onFocus={() => setFocusedField("postal")}
                value={data.postal || "" }
                name="postal" inputMode="numeric" pattern="[0-9]{4,10}" placeholder="e.g. 1000" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="residenceCountry" className="font-medium">Country of Residence</label>
                <select id="residenceCountry" name="residenceCountry" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          {/* Identification */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">3) Identification</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="idType" className="font-medium">ID Type</label>
                <select id="idType" name="idType" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  {idTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="idNumber" className="font-medium">ID / Passport Number</label>
                <input
                  id="idNumber"
                  name="idNumber"
                  onFocus={() => setFocusedField("idNumber")}
                  value={data.idNumber || ""}
                  onChange={onChange}
                  placeholder="AA1234567"
                  pattern="[A-Za-z0-9]{6,12}"
                  title="6–12 alphanumeric characters"
                  className="rounded-xl border p-3"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="idIssueDate" className="font-medium">Issue Date</label>
                <input id="idIssueDate" name="idIssueDate" type="date" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="idExpiry" className="font-medium">Expiry Date</label>
                <input id="idExpiry" name="idExpiry" type="date" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="birthCertificateNumber" className="font-medium">Birth Certificate Number (optional)</label>
                <input id="birthCertificateNumber"
                onFocus={() => setFocusedField("birthCertificateNumber")}
                value={data.birthCertificateNumber || ""}
                name="birthCertificateNumber" onChange={onChange} className="rounded-xl border p-3" />
              </div>
            </div>
          </fieldset>

          {/* Employment & Education */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">4) Employment & Education</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="occupation" className="font-medium">Occupation</label>
                <input id="occupation"
                value={data.occupation || ""}
                onFocus={() => setFocusedField("occupation")}
                name="occupation" onChange={onChange} placeholder="Software Engineer" className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="employer" className="font-medium">Employer / School</label>
                <input id="employer"
                onFocus={() => setFocusedField("employer")}
                value={data.employer || ""}
                name="employer" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="employmentStatus" className="font-medium">Employment Status</label>
                <select id="employmentStatus" name="employmentStatus" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  <option>Employed</option>
                  <option>Self-Employed</option>
                  <option>Student</option>
                  <option>Unemployed</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="highestEducation" className="font-medium">Highest Education</label>
                <select id="highestEducation" name="highestEducation" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  <option>High School</option>
                  <option>Diploma</option>
                  <option>Bachelor's</option>
                  <option>Master's</option>
                  <option>Doctorate</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Travel Details (common in passport/visa services) */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">5) Travel Details</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="travelPurpose" className="font-medium">Purpose of Travel</label>
                <select id="travelPurpose" name="travelPurpose" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  <option>Tourism</option>
                  <option>Business</option>
                  <option>Study</option>
                  <option>Family Visit</option>
                  <option>Transit</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="destinationCountry" className="font-medium">Destination Country</label>
                <select id="destinationCountry" name="destinationCountry" onChange={onChange} className="rounded-xl border p-3">
                  <option value="">Select...</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="intendedStayMonths" className="font-medium">Intended Stay (months)</label>
                <input id="intendedStayMonths"
                onFocus={() => setFocusedField("intendedStayMonths")}
                value={data.intendedStayMonths || ""}
                name="intendedStayMonths" type="number" min={0} max={60} onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="travelDate" className="font-medium">Intended Travel Date</label>
                <input id="travelDate"
                name="travelDate" type="date" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="previousCountries" className="font-medium">Countries Visited in Last 5 Years (comma separated)</label>
                <input id="previousCountries" 
                onFocus={() => setFocusedField("previousCountries")}
                value={data.previousCountries || ""}
                name="previousCountries" onChange={onChange} placeholder="Kenya, Germany, India" className="rounded-xl border p-3" />
              </div>
            </div>
          </fieldset>

          {/* Emergency Contact */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">6) Emergency Contact</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="grid gap-2">
                <label htmlFor="emgName" className="font-medium">Full Name</label>
                <input id="emgName"
                onFocus={() => setFocusedField("emgName")}
                value={data.emgName || ""}
                name="emgName" onChange={onChange} className="rounded-xl border p-3"
                placeholder="Full Name"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="emgRelation" className="font-medium">Relationship</label>
                <input id="emgRelation"
                onFocus={() => setFocusedField("emgRelation")}
                value={data.emgRelation || ""}
                placeholder="e.g. Spouse, Parent"
                name="emgRelation" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="emgPhone" className="font-medium">Phone</label>
                <input id="emgPhone"
                onFocus={() => setFocusedField("emgPhone")}
                value={data.emgPhone || ""}
                placeholder="+251 9XX XXX XXX"
                name="emgPhone" type="tel" inputMode="tel" onChange={onChange} className="rounded-xl border p-3" />
              </div>
            </div>
          </fieldset>

          {/* File Uploads */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">7) Documents & Uploads</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="photo" className="font-medium">Passport Photo</label>
                <input id="photo" name="photo" type="file" accept="image/*" onChange={onChange} className="rounded-xl border p-3" />
                <p className="text-sm text-gray-500">Accepts JPEG/PNG, 2x2 inch style.</p>
              </div>
              <div className="grid gap-2">
                <label htmlFor="supportDocs" className="font-medium">Supporting Documents (multiple)</label>
                <input id="supportDocs" name="supportDocs" type="file" multiple onChange={onChange} className="rounded-xl border p-3" />
                <p className="text-sm text-gray-500">E.g., invitation letter, bank statement, etc.</p>
              </div>
            </div>
          </fieldset>

          {/* Preferences & Other Input Types */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">8) Preferences & Other Fields</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="grid gap-2 md:col-span-3">
                <label htmlFor="bio" className="font-medium">Additional Notes / Bio</label>
                <textarea id="bio"
                onFocus={() => setFocusedField("bio")}
                value={data.bio || ""}
                name="bio" rows={3} onChange={onChange} placeholder="Anything we should know..." className="rounded-xl border p-3" />
              </div>

              <div className="grid gap-2">
                <label htmlFor="preferredContactTime" className="font-medium">Preferred Contact Time</label>
                <input id="preferredContactTime" name="preferredContactTime" type="time" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="startWeek" className="font-medium">Preferred Start Week</label>
                <input id="startWeek" name="startWeek" type="week" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="startMonth" className="font-medium">Preferred Start Month</label>
                <input id="startMonth" name="startMonth" type="month" onChange={onChange} className="rounded-xl border p-3" />
              </div>

              <div className="grid gap-2">
                <label className="font-medium">Contact Channel(s)</label>
                <div className="flex flex-wrap gap-4">
                  {[
                    { v: "email", l: "Email" },
                    { v: "sms", l: "SMS" },
                    { v: "phone", l: "Phone Call" },
                    { v: "whatsapp", l: "WhatsApp" },
                  ].map((opt) => (
                    <label key={opt.v} className="inline-flex items-center gap-2">
                      <input type="checkbox" name="contactChannels" data-group="true" value={opt.v} onChange={onChange} />
                      <span>{opt.l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                <label htmlFor="preferredColor" className="font-medium">Preferred Color</label>
                <input id="preferredColor" name="preferredColor" type="color" onChange={onChange} className="h-12 w-20 rounded-xl border p-1" />
              </div>

              <div className="grid gap-2">
                <label htmlFor="progress" className="font-medium">Application Progress (range)</label>
                <input id="progress" name="progress" type="range" min={0} max={100} step={5} onChange={onChange} className="w-full" />
              </div>

              <div className="grid gap-2">
                <label htmlFor="website" className="font-medium">Personal Website (optional)</label>
                <input id="website"
                onFocus={() => setFocusedField("website")}
                value={data.website || ""}
                name="website" type="url" inputMode="url" placeholder="https://example.com" onChange={onChange} className="rounded-xl border p-3" />
              </div>

              <div className="grid gap-2">
                <label htmlFor="username" className="font-medium">Account Username</label>
                <input id="username"
                onFocus={() => setFocusedField("username")}
                value={data.username || ""}
                name="username" autoComplete="username" onChange={onChange} placeholder="yourname" className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="password" className="font-medium">Account Password</label>
                <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" onChange={onChange} className="rounded-xl border p-3" />
              </div>

              <div className="grid gap-2 md:col-span-3">
                <label htmlFor="skills" className="font-medium">Skills (multi-select)</label>
                <select id="skills" name="skills" multiple onChange={(e) => {
                  const vals = Array.from(e.target.selectedOptions).map((o) => o.value);
                  setData((d) => ({ ...d, skills: vals }));
                }} className="rounded-xl border p-3 h-32">
                  {""}
                  {["Programming", "Design", "Writing", "Management", "Marketing"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          {/* Declarations & Consent */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">9) Declarations & Consent</legend>
            <div className="mt-4 grid gap-4">
              <label className="inline-flex items-start gap-3">
                <input type="checkbox" name="confirmAccuracy" onChange={onChange} required />
                <span>
                  I declare that the information provided is true and correct to the best of my knowledge.
                </span>
              </label>
              <label className="inline-flex items-start gap-3">
                <input type="checkbox" name="agreePrivacy" onChange={onChange} required />
                <span>
                  I agree to the Privacy Policy and consent to data processing for the purposes of this application.
                </span>
              </label>
              <div className="grid gap-2 md:grid-cols-2">
                <div className="grid gap-2">
                  <label htmlFor="signatureName" className="font-medium">Typed Signature (Full Name)</label>
                  <input id="signatureName"
                  onFocus={() => setFocusedField("signatureName")}
                  value={data.signatureName || ""}
                  name="signatureName" onChange={onChange} placeholder="Full legal name" className="rounded-xl border p-3" />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="signatureDate" className="font-medium">Signature Date</label>
                  <input id="signatureDate" name="signatureDate" type="date" onChange={onChange} className="rounded-xl border p-3" />
                </div>
              </div>
            </div>
          </fieldset>

          {/* Payment (commonly needed for services) */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">10) Payment Details</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="cardName" className="font-medium">Name on Card</label>
                <input id="cardName"
                onFocus={() => setFocusedField("cardName")}
                value={data.cardName || ""}
                name="cardName" onChange={onChange} autoComplete="cc-name" className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="cardNumber" className="font-medium">Card Number</label>
                <input id="cardNumber"
                onFocus={() => setFocusedField("cardNumber")}
                value={data.cardNumber || ""}
                name="cardNumber" inputMode="numeric" autoComplete="cc-number" pattern="[0-9]{13,19}" placeholder="4111 1111 1111 1111" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="cardExpiry" className="font-medium">Expiry</label>
                <input id="cardExpiry" name="cardExpiry" type="month" autoComplete="cc-exp" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="cardCvc" className="font-medium">CVC</label>
                <input id="cardCvc" 
                onFocus={() => setFocusedField("cardCvc")}
                value={data.cardCvc || ""}
                name="cardCvc" inputMode="numeric" pattern="[0-9]{3,4}" autoComplete="cc-csc" placeholder="123" onChange={onChange} className="rounded-xl border p-3 w-28" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="billingAddress" className="font-medium">Billing Address (if different)</label>
                <input id="billingAddress" name="billingAddress" onChange={onChange} className="rounded-xl border p-3" />
              </div>
            </div>
          </fieldset>

          {/* Misc / Rare Inputs */}
          <fieldset className="rounded-2xl border bg-white p-6 shadow-sm">
            <legend className="px-2 text-lg font-semibold">11) Miscellaneous Inputs</legend>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="grid gap-2">
                <label htmlFor="datetimeLocal" className="font-medium">Datetime (local)</label>
                <input id="datetimeLocal" name="datetimeLocal" type="datetime-local" onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="numberExample" className="font-medium">Number (with step)</label>
                <input id="numberExample" name="numberExample" type="number" min={0} max={100} step={0.5} defaultValue={0} onChange={onChange} className="rounded-xl border p-3" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="hiddenToken" className="font-medium">Hidden token (example)</label>
                <input id="hiddenToken" name="hiddenToken" type="text" readOnly value="AUTO-GENERATED" className="rounded-xl border p-3 bg-gray-100" />
              </div>
            </div>
          </fieldset>

          <div className="flex items-center justify-between">
            <button type="submit" className="rounded-2xl bg-black px-6 py-3 font-semibold text-white hover:opacity-90">
              Submit Application
            </button>
            <small className="text-gray-600">All fields with * are required.</small>
          </div>
        </form>

        {/* Live JSON Preview */}
        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-3">Live JSON Preview</h2>
          <pre className="rounded-2xl border bg-white p-4 text-sm overflow-auto shadow-sm">
            {JSON.stringify(data, null, 2)}
          </pre>
        </section>
      </div>
    </main>
  );
}
