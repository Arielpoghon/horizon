const countries = ["Tanzania", "Uganda", "Malawi", "Rwanda", "Zambia", "Zimbabwe", "Kenya"];
const graduationYears = Array.from({ length: new Date().getFullYear() - 1989 }, (_, index) => String(1990 + index)).reverse();
const applicationFeeText = "USD 5.00";
const countryFlags = {
  Tanzania: "tz",
  Uganda: "ug",
  Malawi: "mw",
  Rwanda: "rw",
  Zambia: "zm",
  Zimbabwe: "zw",
  Kenya: "ke",
};

const offices = [
  {
    country: "Tanzania",
    city: "Bangata",
    address: "Bangata, Arusha 23207, Tanzania",
    focus: "Healthcare licensing records, agriculture worker intake, and Swiss employer documentation.",
  },
  {
    country: "Uganda",
    city: "Entebbe",
    address: "Entebbe City, Uganda",
    focus: "Candidate screening, interview readiness, and verified document upload support.",
  },
  {
    country: "Malawi",
    city: "Lilongwe",
    address: "Bishop Mackenzie Area, Lilongwe",
    focus: "Nursing, caregiving, dairy, and crop production application coordination.",
  },
  {
    country: "Rwanda",
    city: "Gasabo",
    address: "Gasabo",
    focus: "French-language readiness, clinical documentation, and employer matching.",
  },
  {
    country: "Zambia",
    city: "Gemtone",
    address: "Gemtone",
    focus: "Machinery operators, farm equipment drivers, and agriculture certification checks.",
  },
  {
    country: "Zimbabwe",
    city: "Kadoma",
    address: "Kadoma",
    focus: "Healthcare support, agribusiness, and horticulture candidate support.",
  },
];

const jobs = [
  {
    sector: "healthcare",
    category: "Nursing",
    title: "Registered Nurse",
    locations: "Zurich, Geneva, Lausanne, Basel",
    summary:
      "Horizon Employment Agency is recruiting qualified Registered Nurses for leading Swiss hospitals. Candidates provide patient-centered care, collaborate with multidisciplinary teams, and maintain international healthcare standards.",
    responsibilities: [
      "Monitor patient conditions",
      "Administer medications",
      "Maintain patient records",
      "Assist physicians during clinical procedures",
      "Provide emergency care",
      "Educate patients and families",
      "Operate medical equipment",
      "Follow infection control standards",
      "Coordinate with healthcare teams",
      "Support rehabilitation plans",
    ],
    requirements: [
      "Bachelor or Diploma in Nursing",
      "Minimum 2 years clinical experience",
      "Valid Nursing Council License",
      "Patient care, documentation, emergency response, and ICU knowledge",
      "Communication, teamwork, compassion, and problem-solving",
    ],
    preferred: ["ICU experience", "German or French language basics", "International hospital exposure"],
    conditions: ["Rotational shifts", "Hospital environment", "Possible relocation support"],
  },
  {
    sector: "healthcare",
    category: "Pharmacy",
    title: "Clinical Pharmacist",
    locations: "Swiss hospital pharmacies",
    summary:
      "Pharmacy professionals support medication safety, dispense prescriptions, review clinical therapy plans, and coordinate with physicians and nursing teams.",
    responsibilities: [
      "Review prescriptions",
      "Advise on medication safety",
      "Maintain pharmacy records",
      "Support clinical rounds",
      "Monitor stock levels",
      "Educate patients on dosage",
      "Follow hospital protocols",
      "Report adverse reactions",
    ],
    requirements: [
      "Degree or Diploma in Pharmacy",
      "Minimum 2 years pharmacy experience",
      "Valid pharmacy board registration",
      "Medication management and clinical documentation",
      "Accuracy, ethics, teamwork, and communication",
    ],
    preferred: ["Hospital pharmacy experience", "Pharmaceutical service training", "French or German basics"],
    conditions: ["Hospital pharmacy setting", "Shift or day schedules", "Relocation documentation support"],
  },
  {
    sector: "healthcare",
    category: "Medical Laboratory",
    title: "Medical Laboratory Technologist",
    locations: "Swiss diagnostics and hospital labs",
    summary:
      "Laboratory technologists perform diagnostic testing, maintain quality control, and support hospital decision-making through accurate clinical results.",
    responsibilities: [
      "Collect and process samples",
      "Operate laboratory analyzers",
      "Document test results",
      "Maintain quality control",
      "Follow biosafety procedures",
      "Prepare reagents",
      "Support urgent diagnostics",
      "Coordinate with clinical staff",
    ],
    requirements: [
      "Diploma or Degree in Medical Laboratory Science",
      "Minimum 2 years laboratory experience",
      "Professional laboratory registration",
      "Hematology, microbiology, chemistry, and quality control",
      "Attention to detail, confidentiality, and teamwork",
    ],
    preferred: ["Biomedical science background", "ISO laboratory exposure", "Advanced analyzer experience"],
    conditions: ["Laboratory environment", "Protective equipment required", "Possible rotational duty"],
  },
  {
    sector: "healthcare",
    category: "Healthcare Support",
    title: "Caregiver",
    locations: "Swiss clinics and elder care facilities",
    summary:
      "Caregivers provide daily living support, patient companionship, mobility assistance, and basic care under professional supervision.",
    responsibilities: [
      "Assist with daily living activities",
      "Support mobility and transfers",
      "Monitor comfort and hygiene",
      "Report patient changes",
      "Prepare basic care records",
      "Support feeding routines",
      "Maintain safe care spaces",
      "Provide compassionate companionship",
    ],
    requirements: [
      "Caregiving certificate or healthcare assistant training",
      "Minimum 1 year care experience",
      "Relevant care or first aid certification",
      "Basic patient support and hygiene procedures",
      "Patience, empathy, reliability, and communication",
    ],
    preferred: ["Elderly care experience", "First aid certification", "German or French basics"],
    conditions: ["Care facility environment", "Rotational shifts", "Physical mobility support required"],
  },
  {
    sector: "agriculture",
    category: "Machinery Operation",
    title: "Tractor Operator",
    locations: "Aargau, Thurgau, Valais, Graubünden",
    summary:
      "Horizon Employment Agency is recruiting experienced Tractor Operators for Swiss agricultural farms. Operators manage farm machinery, support crop production activities, and maintain equipment safety standards.",
    responsibilities: [
      "Operate tractors and harvesters",
      "Prepare farmland",
      "Transport farm produce",
      "Maintain farm equipment",
      "Follow agricultural safety procedures",
      "Assist planting operations",
      "Monitor machine performance",
      "Support irrigation systems",
      "Conduct routine inspections",
      "Report mechanical issues",
    ],
    requirements: [
      "Certificate or Diploma in Agriculture or Machinery Operations",
      "Minimum 2 years machinery experience",
      "Valid Driving License and Heavy Machinery Certification",
      "Tractor operations, equipment maintenance, farm safety, and GPS farming systems",
      "Reliability, attention to detail, teamwork, and time management",
    ],
    preferred: ["International Driving Permit", "Dairy farm experience", "Mechanical troubleshooting skills"],
    conditions: ["Outdoor farm environment", "Seasonal weather exposure", "Long hours during harvest seasons"],
  },
  {
    sector: "agriculture",
    category: "Dairy Farming",
    title: "Dairy Farm Manager",
    locations: "Swiss dairy regions",
    summary:
      "Dairy farm managers coordinate livestock care, milking operations, animal health routines, and production records for Swiss dairy employers.",
    responsibilities: [
      "Supervise milking routines",
      "Monitor animal health",
      "Maintain production records",
      "Manage farm staff",
      "Coordinate feed schedules",
      "Support dairy hygiene standards",
      "Report equipment issues",
      "Plan daily farm operations",
    ],
    requirements: [
      "Diploma or Degree in Animal Science, Agriculture, or related field",
      "Minimum 3 years dairy or livestock experience",
      "Animal health and farm safety training",
      "Herd management, milk hygiene, and production planning",
      "Leadership, reliability, and clear communication",
    ],
    preferred: ["Dairy processing experience", "Livestock management certification", "Basic German language skills"],
    conditions: ["Early morning schedules", "Outdoor and barn environments", "Accommodation may be available"],
  },
  {
    sector: "agriculture",
    category: "Crop Production",
    title: "Greenhouse Specialist",
    locations: "Aargau and Thurgau",
    summary:
      "Greenhouse specialists support high-quality crop production through climate control, irrigation management, pest monitoring, and harvest coordination.",
    responsibilities: [
      "Monitor greenhouse climate",
      "Manage irrigation systems",
      "Support planting and pruning",
      "Inspect plant health",
      "Track harvest quality",
      "Apply safety procedures",
      "Maintain production records",
      "Coordinate with farm supervisors",
    ],
    requirements: [
      "Certificate or Diploma in Agriculture, Horticulture, or Crop Production",
      "Minimum 2 years greenhouse or crop experience",
      "Agriculture safety training",
      "Irrigation, pest monitoring, and controlled environment agriculture",
      "Observation, teamwork, and adaptability",
    ],
    preferred: ["Horticulture specialization", "Greenhouse automation exposure", "Forklift certification"],
    conditions: ["Controlled greenhouse environment", "Standing and lifting required", "Seasonal production cycles"],
  },
  {
    sector: "agriculture",
    category: "Agribusiness",
    title: "Agronomist",
    locations: "Swiss crop production regions",
    summary:
      "Agronomists advise on soil, crop planning, farm productivity, and sustainable agricultural practices for Swiss agribusiness organizations.",
    responsibilities: [
      "Assess soil and crop conditions",
      "Recommend crop production plans",
      "Prepare agronomy reports",
      "Support pest and disease control",
      "Advise on irrigation",
      "Train farm teams",
      "Analyze productivity data",
      "Coordinate with farm managers",
    ],
    requirements: [
      "Degree in Agronomy, Soil Science, Agriculture, or related field",
      "Minimum 2 years field advisory experience",
      "Relevant agriculture registration where applicable",
      "Soil analysis, crop planning, and extension services",
      "Analytical thinking, presentation, and teamwork",
    ],
    preferred: ["Agricultural extension experience", "Sustainable farming knowledge", "GIS or precision agriculture skills"],
    conditions: ["Field and office work", "Travel between farms", "Seasonal weather exposure"],
  },
];

const translations = {
  en: {
    heroTitle: "Horizon Employment Agency",
    heroText:
      "Professional placement for healthcare and agriculture talent from Tanzania, Uganda, Malawi, Rwanda, Zambia, Zimbabwe, and Kenya.",
  },
  sw: {
    heroTitle: "Horizon Employment Agency",
    heroText:
      "Uwezeshaji wa ajira kwa wataalamu wa afya na kilimo kutoka Afrika Mashariki kuelekea fursa za kazi nchini Uswisi.",
  },
  fr: {
    heroTitle: "Horizon Employment Agency",
    heroText:
      "Placement professionnel pour les talents de la santé et de l'agriculture vers des opportunités d'emploi en Suisse.",
  },
};

const categoryOptions = {
  healthcare: ["Nursing", "Pharmacy", "Laboratory", "Radiology", "Physiotherapy", "Caregiving"],
  agriculture: ["Crop Farming", "Dairy Farming", "Machinery Operation", "Agribusiness", "Horticulture", "Livestock Management"],
};

const realCandidateImages = {
  healthcareOne: "https://images.unsplash.com/photo-1623854767648-e7bb8009f0db?auto=format&fit=crop&w=900&q=80",
  healthcareTwo: "https://images.unsplash.com/photo-1623854766464-c3645e6841d8?auto=format&fit=crop&w=900&q=80",
  professionalOne: "https://images.unsplash.com/photo-1614023342667-6f060e9d1e04?auto=format&fit=crop&w=900&q=80",
  professionalTwo: "https://images.unsplash.com/photo-1678695972687-033fa0bdbac9?auto=format&fit=crop&w=900&q=80",
  agricultureOne: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=80",
  agricultureTwo: "https://images.unsplash.com/photo-1509099342178-e323b1717dba?auto=format&fit=crop&w=900&q=80",
  agricultureThree: "https://images.unsplash.com/photo-1727235314154-adced9445afc?auto=format&fit=crop&w=900&q=80",
  agricultureFour: "https://images.unsplash.com/photo-1596788068873-9ffd5cacd4c4?auto=format&fit=crop&w=900&q=80",
};

const voiceTestimonials = [
  {
    name: "Amina M.",
    country: "Tanzania",
    role: "Registered Nurse",
    rating: 5,
    quote: "Horizon made the Swiss hospital application feel organized, respectful, and achievable.",
    image: realCandidateImages.healthcareOne,
  },
  {
    name: "Joseph K.",
    country: "Uganda",
    role: "Dairy Farm Supervisor",
    rating: 5,
    quote: "The farm documents, reference checks, and interview preparation were handled professionally.",
    image: realCandidateImages.agricultureOne,
  },
  {
    name: "Grace N.",
    country: "Kenya",
    role: "Clinical Pharmacist",
    rating: 5,
    quote: "I understood every stage, from license review to employer matching and relocation planning.",
    image: realCandidateImages.professionalOne,
  },
  {
    name: "Patrick B.",
    country: "Malawi",
    role: "Tractor Operator",
    rating: 5,
    quote: "The machinery checklist helped me present my driving and equipment experience clearly.",
    image: realCandidateImages.agricultureTwo,
  },
  {
    name: "Claudine U.",
    country: "Rwanda",
    role: "Laboratory Technologist",
    rating: 5,
    quote: "The team helped me prepare my laboratory documents to international employer standards.",
    image: realCandidateImages.healthcareTwo,
  },
  {
    name: "Tendai M.",
    country: "Zimbabwe",
    role: "Agronomist",
    rating: 5,
    quote: "My agribusiness experience was presented in a way Swiss farm employers could evaluate quickly.",
    image: realCandidateImages.agricultureThree,
  },
  {
    name: "Martha C.",
    country: "Zambia",
    role: "Caregiver",
    rating: 5,
    quote: "The application process gave me confidence and kept my documents in one clear profile.",
    image: realCandidateImages.professionalTwo,
  },
  {
    name: "Brian O.",
    country: "Kenya",
    role: "Greenhouse Specialist",
    rating: 5,
    quote: "I liked seeing agriculture jobs explained by role, conditions, and required skills.",
    image: realCandidateImages.agricultureFour,
  },
  {
    name: "Janet A.",
    country: "Uganda",
    role: "ICU Nurse",
    rating: 5,
    quote: "The healthcare pathway showed me exactly what Swiss hospitals expect before interviews.",
    image: realCandidateImages.healthcareOne,
  },
  {
    name: "Elijah S.",
    country: "Tanzania",
    role: "Farm Operations Manager",
    rating: 5,
    quote: "The agriculture portal feels serious and practical, especially for machinery and safety training.",
    image: realCandidateImages.agricultureOne,
  },
  {
    name: "Diane I.",
    country: "Rwanda",
    role: "Radiographer",
    rating: 5,
    quote: "My clinical imaging experience, licenses, and preferred hospital location were easy to organize.",
    image: realCandidateImages.healthcareTwo,
  },
  {
    name: "Blessing T.",
    country: "Zimbabwe",
    role: "Horticulturist",
    rating: 5,
    quote: "The job descriptions were clear about seasonal work, physical requirements, and accommodation.",
    image: realCandidateImages.agricultureTwo,
  },
  {
    name: "Nadia P.",
    country: "Malawi",
    role: "Physiotherapist",
    rating: 5,
    quote: "Horizon helped me understand rehabilitation roles and the documents needed for selection.",
    image: realCandidateImages.professionalOne,
  },
  {
    name: "Samuel L.",
    country: "Zambia",
    role: "Heavy Farm Equipment Driver",
    rating: 5,
    quote: "The apply button on each job made it simple to choose the right agriculture position.",
    image: realCandidateImages.agricultureThree,
  },
  {
    name: "Rose W.",
    country: "Tanzania",
    role: "Midwife",
    rating: 5,
    quote: "The process felt professional from the first form to payment and final submission.",
    image: realCandidateImages.healthcareOne,
  },
];

const stages = [
  {
    title: "Personal Information",
    fields: [
      ["Full Name", "fullName", "text"],
      ["Date of Birth", "dateOfBirth", "date"],
      ["Gender", "gender", "select", ["Female", "Male", "Prefer not to say"]],
      ["Passport Number", "passportNumber", "text"],
      ["Email Address", "email", "email"],
      ["Phone Number", "phone", "tel"],
      ["Nationality", "paymentCountry", "select", countries],
      ["Current Location", "currentLocation", "text"],
      ["Employment Pathway", "preferredSector", "select", ["Healthcare", "Agriculture"]],
      ["Preferred Job Category", "preferredCategory", "select", [...categoryOptions.healthcare, ...categoryOptions.agriculture]],
    ],
  },
  {
    title: "Education & Qualifications",
    fields: [
      ["School/University Name", "school", "text"],
      ["Course/Program", "course", "text"],
      ["Graduation Year", "graduationYear", "select", graduationYears],
      ["GPA/Grade", "grade", "text"],
      ["Upload Academic Certificates", "academicCertificates", "file"],
    ],
  },
  {
    title: "Work Experience",
    fields: [
      ["Previous Employer", "previousEmployer", "text"],
      ["Job Position", "jobPosition", "text"],
      ["Employment Duration", "employmentDuration", "text"],
      ["Responsibilities", "responsibilities", "textarea"],
      ["Reference Contact", "referenceContact", "text"],
      ["International Experience", "internationalExperience", "textarea"],
    ],
  },
  {
    title: "Skills & Documents",
    fields: [
      ["Technical Skills", "technicalSkills", "textarea"],
      ["Language Skills", "languageSkills", "text"],
      ["Computer Skills", "computerSkills", "text"],
      ["Upload CV/Resume", "cv", "file"],
      ["Upload Cover Letter", "coverLetter", "file"],
      ["Upload Passport Copy", "passportCopy", "file"],
    ],
  },
  {
    title: "Review & Submit",
    fields: [],
  },
];

let currentStage = 0;
let currentSector = "healthcare";
let currentVoice = 0;
const formData = {};

function createList(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderCountries() {
  document.getElementById("countryRow").innerHTML = countries
    .map(
      (country) => `
        <span>
          <img src="https://flagcdn.com/w160/${countryFlags[country]}.png" alt="${country} flag" />
          <em>${country}</em>
        </span>
      `
    )
    .join("");
}

function renderJobs(filter = "all") {
  const visibleJobs = filter === "all" ? jobs : jobs.filter((job) => job.sector === filter);
  document.getElementById("jobGrid").innerHTML = visibleJobs
    .map(
      (job) => `
        <article class="job-card ${job.sector}">
          <span class="job-tag">${job.category}</span>
          <h3>${job.title} - Switzerland</h3>
          <p>${job.summary}</p>
          <div class="job-meta">
            <span>${job.locations}</span>
            <span>${job.sector === "healthcare" ? "Healthcare" : "Agriculture"}</span>
          </div>
          <button class="button ${job.sector === "agriculture" ? "agriculture-button" : "primary"} job-apply" type="button" data-job="${job.title}" data-sector="${job.sector}" data-category="${job.category}">
            Apply for ${job.title}
          </button>
          <details>
            <summary>View full job description</summary>
            <h4>Key Responsibilities</h4>
            ${createList(job.responsibilities)}
            <h4>Requirements & Qualifications</h4>
            ${createList(job.requirements)}
            <h4>Preferred Qualifications</h4>
            ${createList(job.preferred)}
            <h4>Working Conditions</h4>
            ${createList(job.conditions)}
          </details>
        </article>
      `
    )
    .join("");
}

function applySector(sector, scrollToJobs = true) {
  currentSector = sector;
  document.body.classList.toggle("theme-agriculture", sector === "agriculture");
  document.body.classList.toggle("theme-healthcare", sector === "healthcare");
  formData.preferredSector = sector === "healthcare" ? "Healthcare" : "Agriculture";

  document.querySelectorAll(".pathway-card, .sector-action").forEach((button) => {
    button.classList.toggle("active", button.dataset.sector === sector);
  });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === sector);
  });

  renderJobs(sector);
  renderStage();
  renderSummary();
  if (scrollToJobs) document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
}

function applyForJob(jobTitle, sector, category) {
  currentSector = sector;
  formData.preferredSector = sector === "healthcare" ? "Healthcare" : "Agriculture";
  formData.preferredCategory = category;
  formData.jobPosition = jobTitle;
  applySector(sector, false);
  currentStage = 0;
  renderStage();
  renderSummary();
  document.getElementById("application").scrollIntoView({ behavior: "smooth" });
}

function renderOffices(activeIndex = 0) {
  const officeList = document.getElementById("officeList");
  const officeDetail = document.getElementById("officeDetail");
  officeList.innerHTML = offices
    .map(
      (office, index) =>
        `<button type="button" class="${index === activeIndex ? "active" : ""}" data-office="${index}">${office.country} Office</button>`
    )
    .join("");

  const office = offices[activeIndex];
  officeDetail.innerHTML = `
    <p class="eyebrow">${office.country} branch</p>
    <h3>${office.city}</h3>
    <p>${office.address}</p>
    <h4>Branch Focus</h4>
    <p>${office.focus}</p>
    <h4>Candidate Support</h4>
    <ul>
      <li>Application intake and document upload support</li>
      <li>Healthcare and agriculture eligibility screening</li>
      <li>Interview preparation and relocation guidance</li>
    </ul>
  `;
}

function setFieldValue(name, value) {
  formData[name] = value;
  renderSummary();
}

function buildField([label, name, type, options]) {
  const value = formData[name] || "";
  const fieldClass = type === "textarea" || type === "file" ? "form-field full" : "form-field";
  const fieldOptions =
    name === "preferredCategory" && formData.preferredSector
      ? categoryOptions[formData.preferredSector.toLowerCase()]
      : options;

  if (type === "select") {
    return `
      <div class="${fieldClass}">
        <label for="${name}">${label}</label>
        <select id="${name}" name="${name}">
          <option value="">Select</option>
          ${fieldOptions.map((option) => `<option value="${option}" ${value === option ? "selected" : ""}>${option}</option>`).join("")}
        </select>
      </div>
    `;
  }

  if (type === "textarea") {
    return `
      <div class="${fieldClass}">
        <label for="${name}">${label}</label>
        <textarea id="${name}" name="${name}">${value}</textarea>
      </div>
    `;
  }

  return `
    <div class="${fieldClass}">
      <label for="${name}">${label}</label>
      <input id="${name}" name="${name}" type="${type}" value="${type === "file" ? "" : value}" />
    </div>
  `;
}

function renderSteps() {
  document.getElementById("steps").innerHTML = stages
    .map((stage, index) => `<li class="${index === currentStage ? "active" : ""}">${index + 1}. ${stage.title}</li>`)
    .join("");
}

function renderReview() {
  return `
    <div class="review-box">
      ${stages
        .slice(0, 4)
        .map(
          (stage) => `
            <section>
              <h3>${stage.title}</h3>
              ${stage.fields
                .map(([label, name]) => `<p><strong>${label}:</strong> ${formData[name] || "Not provided"}</p>`)
                .join("")}
            </section>
          `
        )
        .join("")}
      <label class="terms">
        <input id="termsAccepted" type="checkbox" ${formData.termsAccepted ? "checked" : ""} />
        I confirm that the information provided is accurate and agree to secure document verification, employer matching, and the required ${applicationFeeText} application fee.
      </label>
      <p id="submitMessage" aria-live="polite"></p>
    </div>
  `;
}

function renderStage() {
  renderSteps();
  const stage = stages[currentStage];
  const formStage = document.getElementById("formStage");
  formStage.innerHTML = `
    <h3>${stage.title}</h3>
    ${currentStage === stages.length - 1 ? renderReview() : `<div class="form-grid">${stage.fields.map(buildField).join("")}</div>`}
  `;

  document.getElementById("prevStep").disabled = currentStage === 0;
  document.getElementById("nextStep").textContent = currentStage === stages.length - 1 ? `Pay ${applicationFeeText} & Submit` : "Next";
}

function renderSummary() {
  const summaryItems = [
    ["Name", formData.fullName],
    ["Pathway", formData.preferredSector],
    ["Nationality", formData.paymentCountry],
    ["Category", formData.preferredCategory],
    ["Education", formData.course],
    ["Experience", formData.jobPosition],
    ["Languages", formData.languageSkills],
  ];

  document.getElementById("applicationSummary").innerHTML = `
    <dl>
      ${summaryItems
        .map(([label, value]) => `<div><dt>${label}</dt><dd>${value || "Pending"}</dd></div>`)
        .join("")}
    </dl>
  `;
}

function renderVoices() {
  const visible = voiceTestimonials.slice(currentVoice, currentVoice + 3);
  const normalizedVisible = visible.length === 3 ? visible : [...visible, ...voiceTestimonials.slice(0, 3 - visible.length)];
  document.getElementById("voiceTrack").innerHTML = normalizedVisible
    .map(
      (voice) => `
        <article class="voice-card">
          <img src="${voice.image}" alt="African ${voice.role} applicant from ${voice.country}" />
          <div>
            <span>${voice.country} · ${voice.role}</span>
            <div class="voice-rating" aria-label="${voice.rating} out of 5 stars">${"★".repeat(voice.rating)}${"☆".repeat(5 - voice.rating)}</div>
            <p>${voice.quote}</p>
            <strong>${voice.name}</strong>
          </div>
        </article>
      `
    )
    .join("");

  document.getElementById("voiceDots").innerHTML = voiceTestimonials
    .map(
      (_, index) =>
        `<button class="${index === currentVoice ? "active" : ""}" type="button" data-voice="${index}" aria-label="Show testimonial ${index + 1}"></button>`
    )
    .join("");
}

function moveVoice(direction) {
  currentVoice = (currentVoice + direction + voiceTestimonials.length) % voiceTestimonials.length;
  renderVoices();
}

function saveCurrentFields() {
  const fields = document.querySelectorAll("#formStage input, #formStage select, #formStage textarea");
  fields.forEach((field) => {
    if (field.type === "file") {
      setFieldValue(field.name, field.files[0] ? field.files[0].name : formData[field.name] || "");
      return;
    }
    if (field.type === "checkbox") {
      setFieldValue(field.id, field.checked);
      return;
    }
    setFieldValue(field.name, field.value);
  });
}

async function handleSubmit() {
  saveCurrentFields();
  const message = document.getElementById("submitMessage");
  const submitButton = document.getElementById("nextStep");
  if (!formData.termsAccepted) {
    message.textContent = "Please accept the terms before submitting.";
    message.style.color = "#b42318";
    return;
  }

  if (!formData.fullName || !formData.email) {
    message.textContent = "Full name and email are required before payment.";
    message.style.color = "#b42318";
    return;
  }

  if (!formData.paymentCountry) {
    message.textContent = "Please select your nationality before payment.";
    message.style.color = "#b42318";
    currentStage = 0;
    renderStage();
    return;
  }

  try {
    submitButton.disabled = true;
    message.textContent = "Processing payment...";
    message.style.color = "#0d5ca6";
    const statusTimer = window.setTimeout(() => {
      message.textContent = "Still processing. Please keep this page open...";
    }, 8000);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);

    const response = await fetch("/api/payments/application-fee", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({ application: formData }),
    });
    window.clearTimeout(statusTimer);
    window.clearTimeout(timeout);
    const data = await response
      .json()
      .catch(() => ({
        message:
          "We could not start the secure payment right now. Please try again shortly or contact Horizon Employment Agency for assistance.",
      }));

    if (!response.ok) {
      throw new Error(
        data.message ||
          "We could not start the secure payment right now. Please try again shortly or contact Horizon Employment Agency for assistance."
      );
    }

    sessionStorage.setItem(
      "horizonPendingApplication",
      JSON.stringify({
        merchantReference: data.merchantReference,
        orderTrackingId: data.orderTrackingId,
        amount: data.amount,
        currency: data.currency,
      })
    );
    window.location.href = data.redirectUrl;
  } catch (error) {
    if (error.name === "AbortError") {
      error = new Error("Payment took too long. Please retry in a moment.");
    }
    submitButton.disabled = false;
    message.textContent =
      error.message ||
      "We could not start the secure payment right now. Please try again shortly or contact Horizon Employment Agency for assistance.";
    message.style.color = "#b42318";
  }
}

function bindEvents() {
  document.querySelectorAll(".pathway-card, .sector-action").forEach((button) => {
    button.addEventListener("click", () => applySector(button.dataset.sector));
  });

  document.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      if (button.dataset.filter === "healthcare" || button.dataset.filter === "agriculture") {
        applySector(button.dataset.filter, false);
      } else {
        renderJobs(button.dataset.filter);
      }
    });
  });

  document.getElementById("jobGrid").addEventListener("click", (event) => {
    const button = event.target.closest(".job-apply");
    if (button) applyForJob(button.dataset.job, button.dataset.sector, button.dataset.category);
  });

  document.getElementById("officeList").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-office]");
    if (button) renderOffices(Number(button.dataset.office));
  });

  document.getElementById("applicationForm").addEventListener("input", (event) => {
    const field = event.target;
    if (field.type === "checkbox") {
      setFieldValue(field.id, field.checked);
    } else if (field.type !== "file") {
      setFieldValue(field.name, field.value);
      if (field.name === "preferredSector") {
        const sector = field.value.toLowerCase();
        if (sector === "healthcare" || sector === "agriculture") applySector(sector, false);
      }
    }
  });

  document.getElementById("applicationForm").addEventListener("change", (event) => {
    const field = event.target;
    if (field.type === "file") {
      setFieldValue(field.name, field.files[0] ? field.files[0].name : "");
    }
  });

  document.getElementById("nextStep").addEventListener("click", () => {
    if (currentStage === stages.length - 1) {
      handleSubmit();
      return;
    }
    saveCurrentFields();
    currentStage += 1;
    renderStage();
    renderSummary();
  });

  document.getElementById("prevStep").addEventListener("click", () => {
    saveCurrentFields();
    currentStage = Math.max(0, currentStage - 1);
    renderStage();
    renderSummary();
  });

  document.getElementById("languageSelect").addEventListener("change", (event) => {
    const dictionary = translations[event.target.value];
    Object.entries(dictionary).forEach(([key, value]) => {
      const element = document.querySelector(`[data-i18n="${key}"]`);
      if (element) element.textContent = value;
    });
  });

  document.getElementById("prevVoice").addEventListener("click", () => moveVoice(-1));
  document.getElementById("nextVoice").addEventListener("click", () => moveVoice(1));
  document.getElementById("voiceDots").addEventListener("click", (event) => {
    const dot = event.target.closest("button[data-voice]");
    if (!dot) return;
    currentVoice = Number(dot.dataset.voice);
    renderVoices();
  });

  window.setInterval(() => moveVoice(1), 6500);
}

renderCountries();
applySector("healthcare", false);
renderOffices();
renderStage();
renderSummary();
renderVoices();
bindEvents();
