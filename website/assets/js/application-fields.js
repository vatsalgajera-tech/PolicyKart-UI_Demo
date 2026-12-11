window.PK = window.PK || {};

(function () {
  // Complete Section 9 Field Definitions — Zero missing fields
  var SCHEMA = {
    common: [
      {
        id: "personal",
        title: "1. Personal Details",
        fields: [
          { name: "title", label: "Title", type: "select", options: ["Mr.", "Ms.", "Mrs.", "Dr."] },
          { name: "firstName", label: "First name", type: "text", required: true },
          { name: "middleName", label: "Middle name", type: "text" },
          { name: "lastName", label: "Last name", type: "text", required: true },
          { name: "fatherSpouseName", label: "Father's / Spouse's name", type: "text", required: true },
          { name: "dob", label: "Date of birth", type: "date", required: true },
          { name: "age", label: "Age", type: "number", required: true },
          { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], required: true },
          { name: "maritalStatus", label: "Marital status", type: "select", options: ["Single", "Married", "Divorced", "Widowed"] },
          { name: "nationality", label: "Nationality", type: "text" },
          { name: "residentialStatus", label: "Residential status", type: "select", options: ["Resident Indian", "NRI", "PIO / OCI"] },
          { name: "education", label: "Education", type: "select", options: ["10th / 12th", "Graduate", "Post Graduate", "Doctorate", "Other"] }
        ]
      },
      {
        id: "contact",
        title: "2. Contact Details",
        fields: [
          { name: "mobile", label: "Mobile number", type: "tel", required: true },
          { name: "email", label: "Email ID", type: "email", required: true },
          { name: "address", label: "Address", type: "text", required: true, col: "col-md-8" },
          { name: "city", label: "City", type: "text", required: true },
          { name: "district", label: "District", type: "text" },
          { name: "state", label: "State", type: "text", required: true },
          { name: "pinCode", label: "PIN code", type: "text", required: true },
          { name: "samePermanentAddress", label: "Permanent address same as above", type: "checkbox" }
        ]
      },
      {
        id: "kyc",
        title: "3. KYC & Identity",
        fields: [
          { name: "pan", label: "PAN number", type: "text", required: true },
          { name: "aadhaar", label: "Aadhaar number", type: "text", required: true },
          { name: "passport", label: "Passport number", type: "text" },
          { name: "voterId", label: "Voter ID", type: "text" },
          { name: "idProofType", label: "ID proof type", type: "select", options: ["PAN Card", "Aadhaar Card", "Passport", "Voter ID", "Driving License"] },
          { name: "addressProofType", label: "Address proof type", type: "select", options: ["Aadhaar Card", "Passport", "Utility Bill", "Rent Agreement"] },
          { name: "photoFile", label: "Photo (JPG/PNG)", type: "file" },
          { name: "signatureFile", label: "Signature (JPG/PNG)", type: "file" },
          { name: "idProofFile", label: "ID proof file (PDF/JPG/PNG)", type: "file" },
          { name: "addressProofFile", label: "Address proof file (PDF/JPG/PNG)", type: "file" }
        ]
      },
      {
        id: "occupation",
        title: "4. Occupation & Income",
        fields: [
          { name: "occupationType", label: "Occupation type", type: "select", options: ["Salaried", "Self-Employed / Business", "Professional", "Homemaker", "Retired", "Student"] },
          { name: "employerName", label: "Employer / Business name", type: "text" },
          { name: "designation", label: "Designation", type: "text" },
          { name: "annualIncome", label: "Annual income (₹)", type: "number", required: true },
          { name: "sourceOfIncome", label: "Source of income", type: "select", options: ["Salary", "Business Profit", "Professional Fees", "Investments", "Pension"] },
          { name: "incomeProofType", label: "Income proof type", type: "select", options: ["Form 16 / Payslip", "ITR Last 2 Years", "Bank Statement", "CA Certificate"] }
        ]
      },
      {
        id: "bank",
        title: "5. Bank Details",
        fields: [
          { name: "accountHolder", label: "Account holder name", type: "text", required: true },
          { name: "bankName", label: "Bank name", type: "text", required: true },
          { name: "branch", label: "Branch", type: "text" },
          { name: "accountNumber", label: "Account number", type: "text", required: true },
          { name: "ifsc", label: "IFSC code", type: "text", required: true },
          { name: "upiId", label: "UPI ID", type: "text" },
          { name: "cancelledChequeFile", label: "Cancelled cheque (PDF/JPG/PNG)", type: "file" }
        ]
      },
      {
        id: "nominee",
        title: "6. Nominee Details",
        fields: [
          { name: "nomineeName", label: "Nominee name", type: "text", required: true },
          { name: "nomineeRelation", label: "Relationship", type: "select", options: ["Spouse", "Father", "Mother", "Son", "Daughter", "Brother", "Sister"] },
          { name: "nomineeDob", label: "Nominee DOB", type: "date" },
          { name: "nomineeGender", label: "Nominee gender", type: "select", options: ["Male", "Female", "Other"] },
          { name: "nomineeMobile", label: "Nominee mobile", type: "tel" },
          { name: "nomineeAddress", label: "Nominee address", type: "text" },
          { name: "nomineeShare", label: "Share percentage (%)", type: "number" },
          { name: "appointeeName", label: "Appointee name (if nominee minor)", type: "text" },
          { name: "appointeeRelation", label: "Appointee relationship", type: "text" }
        ]
      },
      {
        id: "policy",
        title: "7. Policy Preferences",
        fields: [
          { name: "planName", label: "Plan name", type: "text", readonly: true },
          { name: "sumInsured", label: "Sum insured (₹)", type: "text" },
          { name: "policyTerm", label: "Policy term", type: "text" },
          { name: "paymentFrequency", label: "Premium payment frequency", type: "select", options: ["Annual", "Half-Yearly", "Quarterly", "Monthly"] },
          { name: "policyStartDate", label: "Policy start date", type: "date" },
          { name: "riders", label: "Riders / add-ons", type: "text" },
          { name: "existingOtherPolicy", label: "Existing policy with other insurer", type: "select", options: ["No", "Yes"] },
          { name: "prevInsurer", label: "Previous insurer", type: "text" },
          { name: "prevPolicyNumber", label: "Previous policy number", type: "text" }
        ]
      },
      {
        id: "declaration",
        title: "8. Declaration & E-Sign",
        fields: [
          { name: "truthDeclaration", label: "I declare that all statements made are true and complete (Truthfulness declaration)", type: "checkbox", required: true, col: "col-12" },
          { name: "termsAccepted", label: "I accept the Policy Terms and Conditions", type: "checkbox", required: true, col: "col-12" },
          { name: "dataConsent", label: "I consent to PolicyKart & insurer storing and sharing my data under Indian DPDP law", type: "checkbox", required: true, col: "col-12" },
          { name: "eSign", label: "E-sign (Type full name)", type: "text", required: true },
          { name: "declDate", label: "Date", type: "date", required: true },
          { name: "declPlace", label: "Place", type: "text", required: true }
        ]
      }
    ],
    life: [
      {
        id: "life-body",
        title: "Life Insurance — Body Details",
        fields: [
          { name: "heightCm", label: "Height (cm)", type: "number" },
          { name: "weightKg", label: "Weight (kg)", type: "number" },
          { name: "bmi", label: "BMI (auto-calculated)", type: "text", readonly: true }
        ]
      },
      {
        id: "life-lifestyle",
        title: "Life Insurance — Lifestyle",
        fields: [
          { name: "smoking", label: "Smoking", type: "select", options: ["No", "Yes - Occasional", "Yes - Regular"] },
          { name: "alcohol", label: "Alcohol", type: "select", options: ["No", "Occasional", "Regular"] },
          { name: "tobacco", label: "Tobacco chewing", type: "select", options: ["No", "Yes"] },
          { name: "drugUse", label: "Drug use", type: "select", options: ["No", "Yes"] },
          { name: "foreignTravel", label: "Foreign travel plans", type: "text" }
        ]
      },
      {
        id: "life-medical",
        title: "Life Insurance — Medical",
        fields: [
          { name: "medicalHistory", label: "Medical history", type: "text" },
          { name: "medicalDetails", label: "Medical details", type: "text" },
          { name: "currentMedicines", label: "Current medicines", type: "text" },
          { name: "pastSurgeries", label: "Past surgeries", type: "text" },
          { name: "familyMedicalHistory", label: "Family medical history", type: "text" },
          { name: "pregnancyStatus", label: "Pregnancy status (women only)", type: "select", options: ["N/A", "No", "Yes"] },
          { name: "medicalTestsConsent", label: "Medical tests consent", type: "checkbox" },
          { name: "medicalReportsFile", label: "Medical reports (PDF/JPG/PNG)", type: "file" }
        ]
      },
      {
        id: "life-existing",
        title: "Life Insurance — Existing Cover & Financial",
        fields: [
          { name: "existingLifeCover", label: "Existing life cover (insurer and amount)", type: "text" },
          { name: "totalExistingCover", label: "Total existing cover (₹)", type: "number" },
          { name: "netWorth", label: "Net worth (₹)", type: "number" },
          { name: "itrDetails", label: "ITR details (last 2 years)", type: "text" },
          { name: "incomeProofFile", label: "Income proof file (PDF/JPG/PNG)", type: "file" }
        ]
      },
      {
        id: "life-plan",
        title: "Life Insurance — Plan Options",
        fields: [
          { name: "purposeOfInsurance", label: "Purpose of insurance", type: "select", options: ["Family Income Protection", "Loan / Mortgage Cover", "Wealth Creation", "Child Education / Marriage", "Retirement"] },
          { name: "premiumPaymentTerm", label: "Premium payment term", type: "text" },
          { name: "deathBenefitOption", label: "Death benefit option", type: "select", options: ["Lump Sum", "Monthly Income", "Lump Sum + Monthly Income"] },
          { name: "maturityBenefitOption", label: "Maturity benefit option", type: "select", options: ["Pure Term (Nil)", "Return of Premium", "Endowment Bonus"] },
          { name: "riders", label: "Riders", type: "text" },
          { name: "fundChoiceRisk", label: "Fund choice and risk appetite (ULIP only)", type: "select", options: ["N/A (Non-ULIP)", "Equity Growth (High Risk)", "Balanced (Medium Risk)", "Debt / Liquid (Low Risk)"] }
        ]
      }
    ],
    vehicle: [
      {
        id: "veh-owner",
        title: "Vehicle Insurance — Owner Details",
        fields: [
          { name: "ownerType", label: "Owner type", type: "select", options: ["Individual", "Company / Firm"] },
          { name: "dlNumber", label: "Driving license number", type: "text", required: true },
          { name: "dlExpiry", label: "DL expiry date", type: "date" },
          { name: "drivingExperience", label: "Driving experience", type: "text" }
        ]
      },
      {
        id: "veh-identity",
        title: "Vehicle Insurance — Vehicle Identity",
        fields: [
          { name: "vehicleType", label: "Vehicle type", type: "select", options: ["Private Car", "Two-Wheeler", "Commercial Vehicle"] },
          { name: "make", label: "Make", type: "text" },
          { name: "model", label: "Model", type: "text" },
          { name: "variant", label: "Variant", type: "text" },
          { name: "fuelType", label: "Fuel type", type: "select", options: ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"] },
          { name: "regNumber", label: "Registration number", type: "text", required: true },
          { name: "regDate", label: "Registration date", type: "date" },
          { name: "rtoCity", label: "RTO city", type: "text" },
          { name: "mfgYear", label: "Manufacturing year", type: "number" },
          { name: "engineNumber", label: "Engine number", type: "text" },
          { name: "chassisNumber", label: "Chassis number", type: "text" },
          { name: "color", label: "Color", type: "text" }
        ]
      },
      {
        id: "veh-specs",
        title: "Vehicle Insurance — Vehicle Specs",
        fields: [
          { name: "cubicCapacity", label: "Cubic capacity (CC)", type: "text" },
          { name: "seatingCapacity", label: "Seating capacity", type: "number" },
          { name: "odometer", label: "Odometer reading", type: "text" },
          { name: "vehicleUse", label: "Vehicle use", type: "select", options: ["Personal", "Business / Commercial"] },
          { name: "cngKit", label: "CNG / LPG kit", type: "select", options: ["No", "Company Fitted", "External Endorsed"] },
          { name: "antiTheft", label: "Anti-theft device", type: "select", options: ["No", "Yes (ARAI Approved)"] },
          { name: "parkingType", label: "Parking type", type: "select", options: ["Covered Stilt / Garage", "Open Society Parking", "Street"] },
          { name: "hypothecation", label: "Hypothecation / financier", type: "text" },
          { name: "vehicleIdv", label: "Vehicle IDV (₹)", type: "number" }
        ]
      },
      {
        id: "veh-history",
        title: "Vehicle Insurance — Insurance History & Cover Options",
        fields: [
          { name: "prevInsurer", label: "Previous insurer", type: "text" },
          { name: "prevPolicyNo", label: "Previous policy number", type: "text" },
          { name: "prevPolicyExpiry", label: "Previous policy expiry", type: "date" },
          { name: "claimLastYear", label: "Claim in last year", type: "select", options: ["No", "Yes"] },
          { name: "policyType", label: "Policy type", type: "select", options: ["Comprehensive", "Third-Party Only", "Own Damage Only"] },
          { name: "addons", label: "Add-ons", type: "text" },
          { name: "voluntaryDeductible", label: "Voluntary deductible (₹)", type: "select", options: ["0", "2500", "5000", "7500", "15000"] },
          { name: "ownerDriverPa", label: "Owner-driver PA cover", type: "select", options: ["Yes (₹15 Lakh)", "Already Covered Elsewhere"] }
        ]
      },
      {
        id: "veh-docs",
        title: "Vehicle Insurance — Documents",
        fields: [
          { name: "rcCopyFile", label: "RC copy (PDF/JPG/PNG)", type: "file" },
          { name: "dlCopyFile", label: "Driving license copy (PDF/JPG/PNG)", type: "file" },
          { name: "prevPolicyFile", label: "Previous policy copy (PDF/JPG/PNG)", type: "file" },
          { name: "vehiclePhotosFile", label: "Vehicle photos (front, back, left, right)", type: "file" }
        ]
      }
    ],
    health: [
      {
        id: "hlt-plan",
        title: "Health Insurance — Plan & Members",
        fields: [
          { name: "planType", label: "Plan type", type: "select", options: ["Individual", "Family Floater", "Senior Citizen"] },
          { name: "memberCount", label: "Number of members", type: "number" },
          { name: "memberName", label: "Member name(s)", type: "text" },
          { name: "memberRelation", label: "Member relation(s)", type: "text" },
          { name: "memberDob", label: "Member DOB(s)", type: "text" },
          { name: "memberGender", label: "Member gender(s)", type: "text" },
          { name: "preferredHospital", label: "Preferred city / hospital", type: "text" }
        ]
      },
      {
        id: "hlt-body",
        title: "Health Insurance — Body Details",
        fields: [
          { name: "heightCm", label: "Height (cm)", type: "number" },
          { name: "weightKg", label: "Weight (kg)", type: "number" },
          { name: "bmi", label: "BMI (auto-calculated)", type: "text", readonly: true },
          { name: "bloodGroup", label: "Blood group", type: "select", options: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"] }
        ]
      },
      {
        id: "hlt-medical",
        title: "Health Insurance — Medical & Lifestyle",
        fields: [
          { name: "preExistingDiseases", label: "Pre-existing diseases", type: "select", options: ["None", "Diabetes", "Hypertension", "Asthma", "Thyroid", "Heart Condition", "Multiple / Other"] },
          { name: "diseaseDetails", label: "Disease details", type: "text" },
          { name: "currentMedicines", label: "Current medicines", type: "text" },
          { name: "pastSurgeries", label: "Past surgeries", type: "text" },
          { name: "hospitalization4Years", label: "Hospitalization in last 4 years", type: "select", options: ["No", "Yes"] },
          { name: "familyMedicalHistory", label: "Family medical history", type: "text" },
          { name: "pregnancyStatus", label: "Pregnancy status (women only)", type: "select", options: ["N/A", "No", "Yes"] },
          { name: "smoking", label: "Smoking", type: "select", options: ["No", "Yes"] },
          { name: "alcohol", label: "Alcohol", type: "select", options: ["No", "Occasional", "Regular"] },
          { name: "tobacco", label: "Tobacco chewing", type: "select", options: ["No", "Yes"] },
          { name: "hazardousSports", label: "Hazardous occupation or sports", type: "select", options: ["No", "Yes"] }
        ]
      },
      {
        id: "hlt-history",
        title: "Health Insurance — History, Consent & Documents",
        fields: [
          { name: "previousClaims", label: "Previous claims", type: "select", options: ["No", "Yes"] },
          { name: "prevRejection", label: "Previous rejection or loading", type: "select", options: ["No", "Yes"] },
          { name: "existingHealthCover", label: "Existing health cover", type: "text" },
          { name: "waitingPeriodWaiver", label: "Waiting period waiver request", type: "select", options: ["No", "Yes (Portability)"] },
          { name: "medicalCheckupConsent", label: "Pre-policy medical check-up consent", type: "checkbox" },
          { name: "prevPolicyCopyFile", label: "Previous policy copy (PDF/JPG/PNG)", type: "file" },
          { name: "medicalReportsFile", label: "Medical reports (PDF/JPG/PNG)", type: "file" },
          { name: "dischargeSummaryFile", label: "Discharge summary (PDF/JPG/PNG)", type: "file" }
        ]
      }
    ]
  };

  function demoDataFor(customer, selectedPolicies) {
    var nameParts = (customer && customer.name ? customer.name : "Rohan Sharma").split(" ");
    var first = nameParts[0] || "Rohan";
    var last = nameParts.slice(1).join(" ") || "Sharma";
    var planNames = (selectedPolicies || []).map(function (p) { return p.planName; }).join(", ") || "Selected Policy";
    var totalSum = (selectedPolicies || []).reduce(function (s, p) { return s + Number(p.sumInsured || 0); }, 0) || 1000000;
    var terms = (selectedPolicies || []).map(function (p) { return p.term; }).join(", ") || "1 Year";
    var today = window.PK.store.todayStr();

    return {
      common: {
        title: customer && customer.gender === "Female" ? "Ms." : "Mr.",
        firstName: first,
        middleName: "Kumar",
        lastName: last,
        fatherSpouseName: "Rajesh " + last,
        dob: (customer && customer.dob) || "1993-07-15",
        age: String((customer && customer.age) || 33),
        gender: (customer && customer.gender) || "Male",
        maritalStatus: "Married",
        nationality: "Indian",
        residentialStatus: "Resident Indian",
        education: "Graduate",
        mobile: (customer && customer.mobile) || "9840055667",
        email: (customer && customer.email) || "customer@gmail.com",
        address: "302, Greenwoods Apartment, MG Road",
        city: (customer && customer.city) || "Mumbai",
        district: (customer && customer.city) || "Mumbai",
        state: "Maharashtra",
        pinCode: "400001",
        samePermanentAddress: true,
        pan: "ABCDE9988K",
        aadhaar: "XXXX-XXXX-4412",
        passport: "N7781234",
        voterId: "MH/02/119/8841",
        idProofType: "PAN Card",
        addressProofType: "Aadhaar Card",
        photoFile: first + "_Photo.jpg",
        signatureFile: first + "_Signature.png",
        idProofFile: first + "_PAN.pdf",
        addressProofFile: first + "_Aadhaar.pdf",
        occupationType: "Salaried",
        employerName: "TechNova Solutions Pvt Ltd",
        designation: "Senior Engineer",
        annualIncome: String((customer && customer.annualIncome) || 950000),
        sourceOfIncome: "Salary",
        incomeProofType: "Form 16 / Payslip",
        accountHolder: first + " " + last,
        bankName: "HDFC Bank",
        branch: "Fort Branch",
        accountNumber: "50100239481209",
        ifsc: "HDFC0000060",
        upiId: first.toLowerCase() + "@okhdfcbank",
        cancelledChequeFile: "Cancelled_Cheque.jpg",
        nomineeName: "Neha " + last,
        nomineeRelation: "Spouse",
        nomineeDob: "1995-04-20",
        nomineeGender: "Female",
        nomineeMobile: "9820099112",
        nomineeAddress: "302, Greenwoods Apartment, MG Road",
        nomineeShare: "100",
        appointeeName: "",
        appointeeRelation: "",
        planName: planNames,
        sumInsured: String(totalSum),
        policyTerm: terms,
        paymentFrequency: "Annual",
        policyStartDate: today,
        riders: "Accidental & Critical Cover",
        existingOtherPolicy: "No",
        prevInsurer: "None",
        prevPolicyNumber: "N/A",
        truthDeclaration: true,
        termsAccepted: true,
        dataConsent: true,
        eSign: first + " " + last,
        declDate: today,
        declPlace: (customer && customer.city) || "Mumbai"
      },
      life: {
        heightCm: "172",
        weightKg: "70",
        bmi: "23.7",
        smoking: "No",
        alcohol: "Occasional",
        tobacco: "No",
        drugUse: "No",
        foreignTravel: "No planned high-risk travel",
        medicalHistory: "None",
        medicalDetails: "Healthy",
        currentMedicines: "None",
        pastSurgeries: "None",
        familyMedicalHistory: "No hereditary illness",
        pregnancyStatus: "N/A",
        medicalTestsConsent: true,
        medicalReportsFile: "Annual_Health_Report.pdf",
        existingLifeCover: "None",
        totalExistingCover: "0",
        netWorth: "4200000",
        itrDetails: "FY24-25: ₹8.9L, FY25-26: ₹9.5L",
        incomeProofFile: "ITR_Form16_2Yrs.pdf",
        purposeOfInsurance: "Family Income Protection",
        premiumPaymentTerm: "20 Years",
        deathBenefitOption: "Lump Sum",
        maturityBenefitOption: "Pure Term (Nil)",
        riders: "Accidental Death Benefit",
        fundChoiceRisk: "N/A (Non-ULIP)"
      },
      vehicle: {
        ownerType: "Individual",
        dlNumber: "MH0120160044192",
        dlExpiry: "2036-07-15",
        drivingExperience: "10 Years",
        vehicleType: "Private Car",
        make: "Maruti Suzuki",
        model: "Baleno",
        variant: "Alpha AGS",
        fuelType: "Petrol",
        regNumber: "MH01DE4490",
        regDate: "2024-03-10",
        rtoCity: "Mumbai South (MH-01)",
        mfgYear: "2024",
        engineNumber: "K12N9921044",
        chassisNumber: "MBH12345678901234",
        color: "Nexa Blue",
        cubicCapacity: "1197 cc",
        seatingCapacity: "5",
        odometer: "11200 km",
        vehicleUse: "Personal",
        cngKit: "No",
        antiTheft: "Yes (ARAI Approved)",
        parkingType: "Covered Stilt / Garage",
        hypothecation: "ICICI Bank",
        vehicleIdv: "780000",
        prevInsurer: "New India Assurance",
        prevPolicyNo: "NIA-MOT-449102",
        prevPolicyExpiry: today,
        claimLastYear: "No",
        policyType: "Comprehensive",
        addons: "Zero Dep, RSA, Key Protect",
        voluntaryDeductible: "0",
        ownerDriverPa: "Yes (₹15 Lakh)",
        rcCopyFile: "RC_MH01DE4490.pdf",
        dlCopyFile: "Driving_License.jpg",
        prevPolicyFile: "Prev_Motor_Policy.pdf",
        vehiclePhotosFile: "Vehicle_4Sides_Photos.jpg"
      },
      health: {
        planType: "Family Floater",
        memberCount: "2",
        memberName: first + " " + last + ", Neha " + last,
        memberRelation: "Self, Spouse",
        memberDob: "1993-07-15 / 1995-04-20",
        memberGender: "Male / Female",
        preferredHospital: "Kokilaben Hospital, Mumbai",
        heightCm: "172",
        weightKg: "70",
        bmi: "23.7",
        bloodGroup: "O+",
        preExistingDiseases: "None",
        diseaseDetails: "N/A",
        currentMedicines: "None",
        pastSurgeries: "None",
        hospitalization4Years: "No",
        familyMedicalHistory: "None",
        pregnancyStatus: "N/A",
        smoking: "No",
        alcohol: "Occasional",
        tobacco: "No",
        hazardousSports: "No",
        previousClaims: "No",
        prevRejection: "No",
        existingHealthCover: "None",
        waitingPeriodWaiver: "No",
        medicalCheckupConsent: true,
        prevPolicyCopyFile: "Prev_Health_Policy.pdf",
        medicalReportsFile: "CBC_Lipid_Profile.pdf",
        dischargeSummaryFile: "N/A"
      }
    };
  }

  function renderSectionsForm(containerEl, sectionScope, sections, dataObj, readOnly) {
    var html = "";
    sections.forEach(function (sec) {
      html += '<div class="card border mb-3"><div class="card-header bg-light fw-semibold py-2">' + sec.title + '</div><div class="card-body"><div class="row g-3">';
      sec.fields.forEach(function (f) {
        var val = dataObj && dataObj[f.name] !== undefined ? dataObj[f.name] : "";
        var colClass = f.col || "col-md-4";
        var id = "fld_" + sectionScope + "_" + f.name;
        var reqMark = f.required ? ' <span class="text-danger">*</span>' : "";
        var reqAttr = f.required ? " required" : "";
        var roAttr = (readOnly || f.readonly) ? " disabled" : "";

        if (f.type === "checkbox") {
          html += '<div class="' + colClass + '"><div class="form-check mt-2">';
          html += '<input class="form-check-input pk-app-field" type="checkbox" id="' + id + '" data-scope="' + sectionScope + '" data-field="' + f.name + '"' + (val ? " checked" : "") + reqAttr + roAttr + '>';
          html += '<label class="form-check-label small" for="' + id + '">' + f.label + reqMark + '</label></div></div>';
        } else if (f.type === "select") {
          html += '<div class="' + colClass + '"><label class="form-label small fw-medium mb-1" for="' + id + '">' + f.label + reqMark + '</label>';
          html += '<select class="form-select form-select-sm pk-app-field" id="' + id + '" data-scope="' + sectionScope + '" data-field="' + f.name + '"' + reqAttr + roAttr + '>';
          (f.options || []).forEach(function (opt) {
            html += '<option value="' + opt + '"' + (val === opt ? " selected" : "") + '>' + opt + '</option>';
          });
          html += '</select></div>';
        } else if (f.type === "file") {
          html += '<div class="' + colClass + '"><label class="form-label small fw-medium mb-1" for="' + id + '">' + f.label + reqMark + '</label>';
          if (readOnly) {
            html += '<div class="form-control form-control-sm bg-light text-truncate">' + (val || "Not uploaded") + '</div>';
          } else {
            html += '<input type="file" accept=".pdf,.jpg,.jpeg,.png" class="form-control form-control-sm pk-app-file" id="' + id + '" data-scope="' + sectionScope + '" data-field="' + f.name + '">';
            html += '<div class="form-text text-success small" id="' + id + '_name">' + (val ? "Attached: " + val : "PDF/JPG/PNG (max 5MB)") + '</div>';
          }
          html += '</div>';
        } else {
          html += '<div class="' + colClass + '"><label class="form-label small fw-medium mb-1" for="' + id + '">' + f.label + reqMark + '</label>';
          html += '<input type="' + f.type + '" class="form-control form-control-sm pk-app-field" id="' + id + '" data-scope="' + sectionScope + '" data-field="' + f.name + '" value="' + String(val).replace(/"/g, "&quot;") + '"' + reqAttr + roAttr + '>';
          html += '</div>';
        }
      });
      html += '</div></div></div>';
    });
    containerEl.innerHTML = html;
  }

  function renderReadOnlySummary(formData, categories) {
    var html = "";
    var renderGroup = function (scopeKey, sections) {
      var dataObj = (formData && formData[scopeKey]) || {};
      sections.forEach(function (sec) {
        html += '<h6 class="fw-bold text-teal mt-3 mb-2 border-bottom pb-1">' + sec.title + '</h6><div class="row g-2 mb-2">';
        sec.fields.forEach(function (f) {
          var v = dataObj[f.name];
          if (typeof v === "boolean") v = v ? "Yes" : "No";
          if (!v && v !== 0) v = "—";
          html += '<div class="col-md-4 col-sm-6"><div class="small text-muted">' + f.label + '</div><div class="small fw-semibold text-break">' + v + '</div></div>';
        });
        html += '</div>';
      });
    };
    renderGroup("common", SCHEMA.common);
    (categories || []).forEach(function (cat) {
      var k = cat.toLowerCase();
      if (SCHEMA[k]) renderGroup(k, SCHEMA[k]);
    });
    return html;
  }

  window.PK.fields = {
    SCHEMA: SCHEMA,
    demoDataFor: demoDataFor,
    renderSectionsForm: renderSectionsForm,
    renderReadOnlySummary: renderReadOnlySummary
  };
})();
