/* ==================================================================
   GLOBAL DATA — edit this file to update the whole website.
   ================================================================== */

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  department: string;
  qualifications: string[];
  affiliations?: string[];
  conditions: string[];
  /** Short text shown on cards, e.g. "Every Sunday · 9:00 AM – 1:00 PM" */
  schedule: string;
  days: string[]; // used for the weekly timetable
  hours: string;
  phones: string[];
  facilities?: string[];
  note?: string;
};

export const clinic = {
  name: "Madina Poly Clinic & Clinical Lab",
  shortName: "Madina Poly Clinic",
  area: "Garh More",
  address: "Madina Plaza, Jhang Road, Garh More",
  tagline: "Specialist doctors, lab and diagnostics under one roof.",
  contacts: [
    { name: "M. Afzal", phone: "0301-4700361" },
    { name: "Sajad Raza", phone: "0307-7365376" },
  ],
  /** WhatsApp number in international format, no + or dashes */
  whatsapp: "923014700361",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Madina+Poly+Clinic+Garh+More+Jhang+Road",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Timetable", href: "#timetable" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  title: "Specialist care for the whole family",
  subtitle: "Chest, child, stomach, heart, skin and bone doctors — with ECG, echo, ultrasound and lab on site.",
  primaryCta: { label: "Book appointment", href: "#appointment" },
  secondaryCta: { label: "See doctors", href: "#doctors" },
};

export const specialCamp = {
  enabled: true,
  title: "Free chest camp — one day only",
  doctor: "Dr. Hafiz Kamal Din",
  date: "Sunday, November 29, 2026",
  time: "1:00 PM – 5:00 PM",
  description: "Free consultation for TB, asthma, pneumonia, allergy, lung fibrosis, smoking cessation, snoring and sleep disorders.",
};

export const facilities = [
  { icon: "ecg", title: "ECG", text: "Quick heart tracing on site." },
  { icon: "echo", title: "Echocardiography", text: "Heart ultrasound by specialists." },
  { icon: "ultrasound", title: "Color Doppler Ultrasound", text: "Daily, 1:00 PM – 4:00 PM." },
  { icon: "lab", title: "Clinical Laboratory", text: "Blood and other tests in the same building." },
  { icon: "pharmacy", title: "Madina Pharmacy", text: "Collect prescribed medicines before you leave." },
  { icon: "surgery", title: "Bone & Joint Surgery", text: "Available on Sehat Sahulat Card." },
];

export const stats = [
  { value: "7", label: "Specialist doctors" },
  { value: "6", label: "Days a week with a doctor" },
  { value: "5", label: "On-site diagnostics" },
  { value: "1", label: "Building, one address" },
];

export const doctors: Doctor[] = [
  {
    id: "kamal-din",
    name: "Dr. Hafiz Kamal Din",
    specialty: "Consultant Chest Specialist",
    department: "Chest & Lungs",
    qualifications: [
      "MBBS (UHS, Lahore)",
      "MD Pulmonology (KEMU), CHPE",
      "Member American Thoracic Society",
      "Member European Respiratory Society",
      "Assistant Professor of Pulmonology, Shahida Islam Medical College, Lodhran",
    ],
    affiliations: ["Nishtar Medical University Hospital, Multan", "Shahida Islam Medical College, Lodhran"],
    conditions: [
      "TB", "Asthma", "Pneumonia", "Respiratory Allergy", "Chronic Flu/Catarrh",
      "Post-nasal Drip (Kaira)", "Corona", "Lung Cancer", "Lung Shrinkage/Fibrosis",
      "Smoking Cessation", "Snoring and Sleep Disorders", "Pleural Effusion / Pneumothorax",
    ],
    schedule: "Every Sunday · 2:00 PM – 5:00 PM",
    days: ["Sunday"],
    hours: "2:00 PM – 5:00 PM",
    phones: ["0301-4700361", "0307-7365376"],
    facilities: ["ECG", "Laboratory", "Echocardiography", "Madina Pharmacy"],
    note: "Free camp on Sunday, November 29, 2026 · 1:00 PM – 5:00 PM",
  },
  {
    id: "asif-raza",
    name: "Dr. Muhammad Asif Raza Dab",
    specialty: "Child Specialist & Neonatologist",
    department: "Child Care",
    qualifications: ["MBBS", "MD (Pediatric Medicine)", "Consultant Child Specialist & Neonatologist"],
    affiliations: ["Registrar, Children Hospital & Institute of Child Health, Multan"],
    conditions: [
      "Pneumonia", "Asthma", "Stunted Growth", "Loss of Appetite", "TB", "Seizures / Fits",
      "Typhoid Fever", "Weak Bones", "Brain and Nervous Weakness", "Epilepsy",
      "Muscular Diseases in Children", "Delayed Speech and Walking", "Pediatric Heart Problems",
      "Thalassemia", "Pediatric Blood Disorders", "Jaundice and Liver Diseases",
      "Pediatric Kidney and Heart Diseases",
    ],
    schedule: "Every Sunday · 4:00 PM – 7:00 PM",
    days: ["Sunday"],
    hours: "4:00 PM – 7:00 PM",
    phones: ["0301-4700361", "0307-7365376"],
    facilities: ["Madina Pharmacy"],
  },
  {
    id: "jamshaid",
    name: "Dr. Jamshaid Haider Kathia",
    specialty: "Gastroenterologist, Endoscopist & Colonoscopist",
    department: "Stomach & Liver",
    qualifications: ["MBBS", "RMP", "MD Gastroenterology, King Edward Medical University, Lahore", "Endoscopist & Colonoscopist"],
    affiliations: ["King Edward Medical University, Lahore"],
    conditions: [
      "Stomach", "Liver", "Pancreas", "Gallbladder", "Hepatitis C (Kala Yarqan)",
      "Hepatitis B / Jaundice (Peela Yarqan)", "Intestines", "Hemorrhoids / Piles",
    ],
    schedule: "Every Sunday · 9:00 AM – 1:00 PM",
    days: ["Sunday"],
    hours: "9:00 AM – 1:00 PM",
    phones: ["0301-4700361", "0307-7365376"],
    facilities: ["Madina Pharmacy"],
  },
  {
    id: "sadaf",
    name: "Dr. Lady Sadaf Nisar Chaudhry",
    specialty: "Consultant Radiologist",
    department: "Radiology",
    qualifications: ["MBBS", "FCPS Radiology"],
    conditions: ["Color Doppler Ultrasound"],
    schedule: "Daily · 1:00 PM – 4:00 PM",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    hours: "1:00 PM – 4:00 PM",
    phones: ["0301-4700361", "0307-7365376"],
    facilities: ["ECG", "Laboratory", "Echocardiography", "Madina Pharmacy"],
  },
  {
    id: "tariq-shafi",
    name: "Dr. Muhammad Tariq Shafi",
    specialty: "Consultant Cardiologist & Medical Specialist",
    department: "Heart & Medicine",
    qualifications: ["MBBS", "MCPS (Medicine)", "FCPS (Cardiac)"],
    affiliations: [
      "Former Registrar, Nishtar Medical University / Hospital, Multan",
      "Senior Registrar, Ch. Pervaiz Elahi Institute of Cardiology, Multan",
    ],
    conditions: [
      "Heart Diseases", "Blood Pressure", "Palpitations", "Diabetes (Sugar)",
      "Cholesterol", "Shortness of Breath", "Swelling of Feet",
    ],
    schedule: "Every Tuesday · 10:00 AM – 3:00 PM",
    days: ["Tuesday"],
    hours: "10:00 AM – 3:00 PM",
    phones: ["0301-4700361", "0307-7365376"],
    facilities: ["ECG", "Echocardiography"],
  },
  {
    id: "madiha",
    name: "Dr. Syeda Madiha Shah",
    specialty: "Skin Specialist & Aesthetic Physician",
    department: "Skin & Hair",
    qualifications: ["MBBS", "RMP", "MCPS (Dermatology) (R)"],
    conditions: [
      "Skin Diseases", "Hair Problems", "Nail Disorders", "Allergies",
      "Itching / Scabies", "Facial Acne, Spots, Freckles, and Pigmentation",
    ],
    schedule: "Every Tuesday · 10:00 AM – 3:00 PM",
    days: ["Tuesday"],
    hours: "10:00 AM – 3:00 PM",
    phones: ["0301-4700361", "0307-7365376"],
  },
  {
    id: "ghazi",
    name: "Dr. Ghazi Tahir Sial",
    specialty: "Consultant Orthopedic Surgeon",
    department: "Bones & Joints",
    qualifications: ["MBBS", "RMP", "MS (Orthopedic)"],
    affiliations: ["Former Registrar, Services Hospital, Lahore", "Former Registrar, Naseer Hospital, Lahore"],
    conditions: [
      "New and Old Fractures", "Frozen Shoulder", "Muscle Pain", "Joint and Knee Pain",
      "Malunited / Improperly Healed Bones", "Sports Injuries", "Foot and Ankle Pain",
      "Arthritis and Uric Acid", "Back and Neck Pain", "Arthroscopic (Keyhole) Joint Surgery",
      "Congenital Clubfoot / Crooked Feet",
    ],
    schedule: "Every Wednesday · 2:00 PM – 5:00 PM",
    days: ["Wednesday"],
    hours: "2:00 PM – 5:00 PM",
    phones: ["0319-4700361"],
    facilities: ["Bone and Joint Surgery on Sehat Sahulat Card"],
  },
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Timetable", href: "#timetable" },
  { label: "Book appointment", href: "#appointment" },
];
