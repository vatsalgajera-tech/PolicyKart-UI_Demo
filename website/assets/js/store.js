window.PK = window.PK || {};

(function () {
  var DB_KEY = "policykart_db_v1";
  var SESSION_KEY = "policykart_session_v1";

  function loadDB() {
    var raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      var fresh = window.PK.seed();
      localStorage.setItem(DB_KEY, JSON.stringify(fresh));
      return fresh;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      var fallback = window.PK.seed();
      localStorage.setItem(DB_KEY, JSON.stringify(fallback));
      return fallback;
    }
  }

  function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  function resetDB() {
    var fresh = window.PK.seed();
    saveDB(fresh);
    return fresh;
  }

  function getSession() {
    var raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function nowStr() {
    var d = new Date();
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function todayStr() {
    return nowStr().slice(0, 10);
  }

  function addLog(db, actor, message) {
    db.auditLogs = db.auditLogs || [];
    db.auditLogs.unshift({ time: nowStr(), actor: actor, message: message });
    if (db.auditLogs.length > 50) db.auditLogs.length = 50;
  }

  function getCompany(db, companyId) {
    return db.companies.find(function (c) { return c.id === companyId; }) || null;
  }

  function getPolicy(db, policyId) {
    return db.policies.find(function (p) { return p.id === policyId; }) || null;
  }

  function getAgent(db, agentId) {
    return db.agents.find(function (a) { return a.id === agentId; }) || null;
  }

  function getCustomer(db, customerId) {
    return db.customers.find(function (c) { return c.id === customerId; }) || null;
  }

  function getApprovedCompanyIdsForAgent(agent) {
    if (!agent || !agent.companies) return [];
    return agent.companies
      .filter(function (c) { return c.status === "Approved"; })
      .map(function (c) { return c.companyId; });
  }

  function checkEligibility(customer, policy, db) {
    var company = getCompany(db, policy.companyId);
    var cat = (db.categories || []).find(function (c) { return c.name === policy.category; });
    if (!company || company.status !== "Active" || policy.status !== "Active" || (cat && cat.status !== "Active")) {
      return { eligible: false, status: "Not eligible", reason: "Policy, company, or category inactive" };
    }
    if (customer.requiredTypes && customer.requiredTypes.length > 0 && customer.requiredTypes.indexOf(policy.category) === -1) {
      return { eligible: false, status: "Not eligible", reason: "Category not in customer's required insurance types" };
    }
    var rules = policy.eligibility || {};
    var age = Number(customer.age || 30);
    var income = Number(customer.annualIncome || 0);
    var conditions = [];

    if (rules.minAge && age < rules.minAge) {
      return { eligible: false, status: "Not eligible", reason: "Minimum age for this plan is " + rules.minAge + " years (applicant is " + age + ")" };
    }
    if (rules.maxAge && age > rules.maxAge) {
      return { eligible: false, status: "Not eligible", reason: "Maximum entry age for this plan is " + rules.maxAge + " years (applicant is " + age + ")" };
    }
    if (rules.minIncome && income < rules.minIncome) {
      return { eligible: false, status: "Not eligible", reason: "Minimum annual income ₹" + rules.minIncome.toLocaleString("en-IN") + " required" };
    }
    if (customer.isSmoker && rules.smokerAllowed === false) {
      return { eligible: false, status: "Not eligible", reason: "This plan is only available for non-smokers" };
    } else if (customer.isSmoker) {
      conditions.push("Smoker premium loading / nicotine test may apply");
    }
    if (customer.hasPED && rules.preExistingAllowed === false) {
      return { eligible: false, status: "Not eligible", reason: "Pre-existing diseases are not covered under this plan" };
    } else if (customer.hasPED) {
      conditions.push("Pre-existing disease waiting period (2–4 years) or medical underwriting applies");
    }

    // Category-specific eligibility checks
    if (policy.category === "Vehicle") {
      if (age < 18) {
        return { eligible: false, status: "Not eligible", reason: "Vehicle owner must be at least 18 years old with a valid driving licence" };
      }
      if (rules.maxVehicleAge && customer.vehicleAge && Number(customer.vehicleAge) > rules.maxVehicleAge) {
        return { eligible: false, status: "Not eligible", reason: "Vehicle age (" + customer.vehicleAge + " yrs) exceeds max allowed (" + rules.maxVehicleAge + " yrs)" };
      }
      if (customer.vehicleType && rules.vehicleTypes && rules.vehicleTypes.indexOf(customer.vehicleType) === -1) {
        return { eligible: false, status: "Not eligible", reason: "Plan covers " + rules.vehicleTypes.join("/") + " only" };
      }
      if (!customer.vehicleNumber) {
        conditions.push("Valid Vehicle Registration Number & RC required before policy issuance");
      }
    } else if (policy.category === "Health") {
      if (age >= 45 || Number(policy.sumInsured || 0) >= 1000000) {
        conditions.push("Pre-policy medical check-up required for age 45+ or cover ₹10L+");
      }
    } else if (policy.category === "Life") {
      if (customer.occupation && /mining|pilot|armed|offshore/i.test(customer.occupation)) {
        conditions.push("Hazardous occupation underwriting / extra premium may apply");
      }
      if (age >= 45 || Number(policy.sumInsured || 0) >= 5000000) {
        conditions.push("Medical underwriting & income proof (ITR/Form 16) required");
      }
    }

    if (conditions.length > 0) {
      return { eligible: true, status: "Eligible with conditions", conditions: conditions, reason: conditions.join("; ") };
    }
    return { eligible: true, status: "Eligible", conditions: [], reason: "Meets all age, income, health & category rules" };
  }

  function getEligiblePoliciesForCustomer(db, agentId, customerId) {
    var agent = getAgent(db, agentId);
    var customer = getCustomer(db, customerId);
    if (!agent || !customer) return [];
    var approvedCompIds = getApprovedCompanyIdsForAgent(agent);
    return db.policies.filter(function (p) {
      if (approvedCompIds.indexOf(p.companyId) === -1) return false;
      return checkEligibility(customer, p, db).eligible;
    });
  }

  function calculateCommissionBreakdown(db, premium, commissionRate) {
    var s = db.settings;
    var gross = +(premium * (commissionRate / 100)).toFixed(2);
    var platformCharge = +(gross * (s.platformChargePercent / 100)).toFixed(2);
    var remaining = +(gross - platformCharge).toFixed(2);
    var gstAmount = +(remaining * (s.gstPercent / 100)).toFixed(2);
    var tdsAmount = +(remaining * (s.tdsPercent / 100)).toFixed(2);
    var netEarning = +(remaining - gstAmount - tdsAmount).toFixed(2);
    return {
      grossCommission: gross,
      platformCharge: platformCharge,
      gstAmount: gstAmount,
      tdsAmount: tdsAmount,
      netEarning: netEarning
    };
  }

  function getInstallmentPremium(annualPremium, frequency) {
    var ann = Number(annualPremium || 0);
    if (frequency === "Monthly") return Math.round(ann / 12);
    if (frequency === "Quarterly") return Math.round(ann / 4);
    if (frequency === "Half-Yearly") return Math.round(ann / 2);
    return ann;
  }

  function calculatePayable(db, policies, frequency) {
    frequency = frequency || "Annual";
    var annualPremium = policies.reduce(function (sum, p) { return sum + Number(p.premium || 0); }, 0);
    var basePremium = policies.reduce(function (sum, p) { return sum + getInstallmentPremium(p.premium, frequency); }, 0);
    var gstPercent = db.settings.gstPercent || 18;
    var gstAmount = Math.round(basePremium * (gstPercent / 100));
    var total = basePremium + gstAmount;
    return {
      frequency: frequency,
      annualPremium: annualPremium,
      basePremium: basePremium,
      gstPercent: gstPercent,
      gstAmount: gstAmount,
      total: total
    };
  }

  function nextId(db, counterKey, prefix) {
    db.settings[counterKey] = (db.settings[counterKey] || 100) + 1;
    return prefix + "-" + db.settings[counterKey];
  }

  function generatePolicyNumber(db, category) {
    db.settings.policyCounter = (db.settings.policyCounter || 485) + 1;
    var code = (category || "GEN").slice(0, 3).toUpperCase();
    var num = String(db.settings.policyCounter).padStart(5, "0");
    return "POL-" + code + "-2026-" + num;
  }

  function exportCSV(filename, headers, rows) {
    var escapeCell = function (val) {
      var s = val === null || val === undefined ? "" : String(val);
      if (s.indexOf(",") !== -1 || s.indexOf('"') !== -1 || s.indexOf("\n") !== -1) {
        return '"' + s.replace(/"/g, '""') + '"';
      }
      return s;
    };
    var lines = [headers.map(escapeCell).join(",")];
    rows.forEach(function (r) { lines.push(r.map(escapeCell).join(",")); });
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  window.PK.store = {
    loadDB: loadDB,
    saveDB: saveDB,
    resetDB: resetDB,
    getSession: getSession,
    setSession: setSession,
    clearSession: clearSession,
    nowStr: nowStr,
    todayStr: todayStr,
    addLog: addLog,
    getCompany: getCompany,
    getPolicy: getPolicy,
    getAgent: getAgent,
    getCustomer: getCustomer,
    getApprovedCompanyIdsForAgent: getApprovedCompanyIdsForAgent,
    checkEligibility: checkEligibility,
    getEligiblePoliciesForCustomer: getEligiblePoliciesForCustomer,
    calculateCommissionBreakdown: calculateCommissionBreakdown,
    getInstallmentPremium: getInstallmentPremium,
    calculatePayable: calculatePayable,
    nextId: nextId,
    generatePolicyNumber: generatePolicyNumber,
    exportCSV: exportCSV
  };
})();
