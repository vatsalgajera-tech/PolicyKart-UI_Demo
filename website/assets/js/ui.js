window.PK = window.PK || {};

(function () {
  function formatINR(num) {
    var n = Number(num || 0);
    return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  }

  function statusBadge(status) {
    var s = String(status || "Pending");
    var key = s.toLowerCase().replace(/\s+/g, "_");
    return '<span class="pk-badge pk-badge-' + key + '">' + s + '</span>';
  }

  function toast(message, type) {
    type = type || "success";
    var wrap = document.getElementById("pkToastContainer");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "pkToastContainer";
      wrap.className = "toast-container position-fixed bottom-0 end-0 p-3";
      wrap.style.zIndex = "1090";
      document.body.appendChild(wrap);
    }
    var bgClass = type === "danger" ? "text-bg-danger" : type === "warning" ? "text-bg-warning" : type === "info" ? "text-bg-info" : "text-bg-success";
    var el = document.createElement("div");
    el.className = "toast align-items-center " + bgClass + " border-0 show";
    el.setAttribute("role", "alert");
    el.innerHTML = '<div class="d-flex"><div class="toast-body fw-medium">' + message + '</div><button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="this.closest(\'.toast\').remove()"></button></div>';
    wrap.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 3500);
  }

  function openDocumentModal(title, htmlContent) {
    var existing = document.getElementById("pkDocModal");
    if (existing) existing.remove();
    var div = document.createElement("div");
    div.id = "pkDocModal";
    div.className = "modal fade";
    div.tabIndex = -1;
    div.innerHTML =
      '<div class="modal-dialog modal-lg modal-dialog-scrollable">' +
      '  <div class="modal-content">' +
      '    <div class="modal-header">' +
      '      <h5 class="modal-title fw-bold"><i class="bi bi-file-earmark-pdf text-danger me-2"></i>' + title + '</h5>' +
      '      <button type="button" class="btn-close" data-bs-dismiss="modal"></button>' +
      '    </div>' +
      '    <div class="modal-body p-4" id="pkPrintableDoc">' + htmlContent + '</div>' +
      '    <div class="modal-footer no-print">' +
      '      <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button>' +
      '      <button type="button" class="btn btn-pk" onclick="window.print()"><i class="bi bi-printer me-1"></i>Print / Save PDF</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(div);
    var modal = new bootstrap.Modal(div);
    modal.show();
  }

  var NAV_ITEMS = {
    admin: [
      { key: "dashboard", label: "Dashboard", href: "dashboard.html", icon: "bi-speedometer2" },
      { key: "agents", label: "Agents", href: "agents.html", icon: "bi-person-badge" },
      { key: "companies", label: "Companies", href: "companies.html", icon: "bi-building" },
      { key: "policies", label: "Policies", href: "policies.html", icon: "bi-shield-check" },
      { key: "categories", label: "Categories", href: "categories.html", icon: "bi-tags" },
      { key: "customers", label: "Customers", href: "customers.html", icon: "bi-people" },
      { key: "applications", label: "Applications", href: "applications.html", icon: "bi-file-earmark-text" },
      { key: "payments", label: "Payments", href: "payments.html", icon: "bi-credit-card" },
      { key: "claims", label: "Claims", href: "claims.html", icon: "bi-clipboard2-pulse" },
      { key: "revenue", label: "Revenue & Commissions", href: "revenue.html", icon: "bi-graph-up-arrow" },
      { key: "reports", label: "Reports", href: "reports.html", icon: "bi-file-earmark-bar-graph" },
      { key: "profile", label: "Profile", href: "profile.html", icon: "bi-person-circle" }
    ],
    agent: [
      { key: "dashboard", label: "Dashboard", href: "dashboard.html", icon: "bi-speedometer2" },
      { key: "companies", label: "My Companies", href: "companies.html", icon: "bi-building-check" },
      { key: "policies", label: "Policies", href: "policies.html", icon: "bi-shield-check" },
      { key: "customers", label: "Customers", href: "customers.html", icon: "bi-people" },
      { key: "control-panel", label: "Control Panel (Links)", href: "control-panel.html", icon: "bi-send-check" },
      { key: "applications", label: "Applications", href: "applications.html", icon: "bi-file-earmark-check" },
      { key: "payments", label: "Payments", href: "payments.html", icon: "bi-credit-card" },
      { key: "earnings", label: "Earnings", href: "earnings.html", icon: "bi-wallet2" },
      { key: "claims", label: "Claims", href: "claims.html", icon: "bi-clipboard2-pulse" },
      { key: "reports", label: "Reports", href: "reports.html", icon: "bi-file-earmark-bar-graph" },
      { key: "profile", label: "Profile", href: "profile.html", icon: "bi-person-circle" }
    ],
    customer: [
      { key: "dashboard", label: "Dashboard", href: "dashboard.html", icon: "bi-speedometer2" },
      { key: "applications", label: "My Applications", href: "applications.html", icon: "bi-file-earmark-text" },
      { key: "policies", label: "Policies", href: "policies.html", icon: "bi-shield-check" },
      { key: "payments", label: "Payments", href: "payments.html", icon: "bi-credit-card" },
      { key: "claims", label: "Claims", href: "claims.html", icon: "bi-clipboard2-pulse" },
      { key: "reports", label: "Reports", href: "reports.html", icon: "bi-file-earmark-bar-graph" },
      { key: "profile", label: "Profile", href: "profile.html", icon: "bi-person-circle" }
    ]
  };

  function requireAuth(role) {
    var session = window.PK.store.getSession();
    if (!session || session.role !== role) {
      window.location.href = "../index.html";
      return null;
    }
    return session;
  }

  function logout() {
    pkConfirm("Are you sure you want to sign out of your PolicyKart account?", "Confirm Sign Out", "warning", "Sign Out").then(function (ok) {
      if (!ok) return;
      window.PK.store.clearSession();
      window.location.href = "../index.html";
    });
  }

  var _currentTitle = "";

  function renderTopbar(pageTitle) {
    if (pageTitle) _currentTitle = pageTitle;
    var session = window.PK.store.getSession();
    var topbar = document.getElementById("pkTopbar");
    if (!topbar || !session) return;
    var roleText = session.role ? (session.role.charAt(0).toUpperCase() + session.role.slice(1)) : "User";
    topbar.innerHTML =
      '<div class="d-flex align-items-center gap-2">' +
      '  <button class="btn btn-sm btn-outline-secondary d-lg-none" onclick="document.getElementById(\'pkSidebar\').classList.toggle(\'show\')"><i class="bi bi-list fs-5"></i></button>' +
      '  <h5 class="mb-0 fw-bold">' + _currentTitle + '</h5>' +
      '</div>' +
      '<div class="d-flex align-items-center gap-2">' +
      '  <div class="d-inline-flex align-items-center gap-2 bg-light border rounded-pill px-3 py-1">' +
      '    <i class="bi bi-person-check-fill text-success"></i>' +
      '    <span class="fw-semibold small text-dark">' + session.name + '</span>' +
      '    <span class="text-muted small">|</span>' +
      '    <span class="badge bg-teal-subtle text-teal border border-success-subtle rounded-pill" style="font-size:0.72rem;">' + roleText + '</span>' +
      '    <span class="text-muted small font-monospace" style="font-size:0.78rem;">ID: ' + session.id + '</span>' +
      '  </div>' +
      '</div>';
  }

  function initShell(role, activeKey, pageTitle) {
    var session = requireAuth(role);
    if (!session) return null;

    var db = window.PK.store.loadDB();
    var navList = NAV_ITEMS[role] || [];

    var counts = {};
    if (role === "admin") {
      counts.agents = db.agents.filter(function (a) { return a.status === "Pending"; }).length;
      counts.applications = db.applications.filter(function (a) { return a.status === "Pending"; }).length;
      counts.claims = db.claims.filter(function (c) { return c.status === "Pending" || c.status === "Submitted"; }).length;
    } else if (role === "agent") {
      counts.applications = db.applications.filter(function (a) { return a.agentId === session.id && (a.status === "Pending" || a.status === "Query"); }).length;
      counts.claims = db.claims.filter(function (c) {
        var app = c.applicationId ? db.applications.find(function (a) { return a.id === c.applicationId; }) : null;
        var cust = window.PK.store.getCustomer(db, c.customerId);
        var isForMe = c.agentId === session.id || (app && app.agentId === session.id) || (cust && cust.agentIds && cust.agentIds.indexOf(session.id) !== -1);
        return isForMe && (c.status === "Pending" || c.status === "Submitted" || c.status === "Query");
      }).length;
    } else if (role === "customer") {
      counts.applications = db.applications.filter(function (a) { return a.customerId === session.id && a.status === "Query"; }).length;
    }

    var sidebar = document.getElementById("pkSidebar");
    var topbar = document.getElementById("pkTopbar");
    var roleLabel = role === "admin" ? "Administrator Portal" : role === "agent" ? "Advisor Portal" : "Policyholder Portal";

    if (sidebar) {
      var navHtml = navList.map(function (item) {
        var activeCls = item.key === activeKey ? " active" : "";
        var badge = counts[item.key] ? '<span class="badge rounded-pill ' + (item.key === activeKey ? 'bg-white text-dark' : 'bg-warning text-dark') + '">' + counts[item.key] + '</span>' : "";
        return '<a href="' + item.href + '" class="pk-nav-link' + activeCls + '"><i class="bi ' + item.icon + '"></i><span>' + item.label + '</span>' + badge + '</a>';
      }).join("");

      sidebar.innerHTML =
        '<div class="pk-sidebar-header">' +
        '  <a href="../index.html" class="pk-brand-badge"><span class="pk-brand-icon"><i class="bi bi-shield-fill-check"></i></span><span>PolicyKart</span></a>' +
        '  <div class="small text-muted mt-1 fw-medium">' + roleLabel + '</div>' +
        '</div>' +
        '<div class="pk-sidebar-nav">' +
        '  <div class="pk-nav-section">Workspace</div>' + navHtml +
        '</div>' +
        '<div class="p-3 border-top">' +
        '  <button class="btn btn-sm btn-outline-danger w-100 mb-2" onclick="PK.ui.logout()"><i class="bi bi-box-arrow-right me-1"></i>Sign Out</button>' +
        '  <button type="button" class="btn btn-sm btn-outline-pk w-100" onclick="PK.ui.exportSeedJS()" title="Download current localStorage data as seed.js"><i class="bi bi-download me-1"></i>Save as seed.js</button>' +
        '</div>';

      if (!document.getElementById("pkSidebarBackdrop")) {
        var bd = document.createElement("div");
        bd.id = "pkSidebarBackdrop";
        bd.className = "pk-sidebar-backdrop";
        bd.onclick = function () { sidebar.classList.remove("show"); };
        sidebar.insertAdjacentElement("afterend", bd);
      }
    }

    renderTopbar(pageTitle);

    var mainEl = document.querySelector(".pk-main");
    if (mainEl && !document.getElementById("pkMainFooter")) {
      var footer = document.createElement("footer");
      footer.id = "pkMainFooter";
      footer.className = "pk-footer no-print";
      footer.innerHTML =
        '<div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">' +
        '  <div>&copy; ' + new Date().getFullYear() + ' <strong>PolicyKart</strong> Insurance Distribution &amp; Policy Management Portal. All rights reserved.</div>' +
        '  <div class="d-flex gap-3">' +
        '    <span>IRDAI Compliant Demo</span>' +
        '    <span>&bull;</span>' +
        '    <span>Support: support@policykart.in</span>' +
        '  </div>' +
        '</div>';
      mainEl.appendChild(footer);
    }

    return { session: session, db: db };
  }

  function showDialog(opts) {
    return new Promise(function (resolve) {
      var existing = document.getElementById("pkSystemDialogModal");
      if (existing) existing.remove();

      var mode = opts.mode || "alert"; // alert | confirm | prompt
      var variant = opts.variant || "primary"; // primary | danger | warning | success | info
      var iconMap = {
        primary: { bg: "bg-primary-subtle text-primary", icon: "bi-info-circle-fill" },
        danger: { bg: "bg-danger-subtle text-danger", icon: "bi-exclamation-triangle-fill" },
        warning: { bg: "bg-warning-subtle text-warning", icon: "bi-exclamation-circle-fill" },
        success: { bg: "bg-success-subtle text-success", icon: "bi-check-circle-fill" },
        info: { bg: "bg-info-subtle text-info", icon: "bi-info-circle-fill" }
      };
      var ic = iconMap[variant] || iconMap.primary;

      var div = document.createElement("div");
      div.id = "pkSystemDialogModal";
      div.className = "modal fade pk-dialog-modal";
      div.tabIndex = -1;
      div.setAttribute("data-bs-backdrop", "static");

      var inputHtml = mode === "prompt"
        ? '<div class="mt-3 text-start"><label class="form-label small fw-semibold">' + (opts.inputLabel || "Details") + '</label><textarea id="pkDialogInput" class="form-control" rows="2" placeholder="' + (opts.placeholder || "Enter details...") + '">' + (opts.defaultValue || "") + '</textarea><div id="pkDialogError" class="text-danger small mt-1 d-none">Please enter a valid value.</div></div>'
        : "";

      var cancelBtn = mode !== "alert"
        ? '<button type="button" class="btn btn-outline-secondary px-4" id="pkDialogCancelBtn">' + (opts.cancelText || "Cancel") + '</button>'
        : "";

      var okBtnClass = variant === "danger" ? "btn-danger" : variant === "warning" ? "btn-warning" : "btn-pk";

      div.innerHTML =
        '<div class="modal-dialog modal-dialog-centered">' +
        '  <div class="modal-content">' +
        '    <div class="modal-body p-4 text-center">' +
        '      <div class="pk-dialog-icon ' + ic.bg + ' mx-auto"><i class="bi ' + ic.icon + '"></i></div>' +
        '      <h5 class="fw-bold mb-2">' + (opts.title || "Notification") + '</h5>' +
        '      <p class="text-muted mb-0">' + (opts.message || "") + '</p>' +
        inputHtml +
        '      <div class="d-flex justify-content-center gap-2 mt-4">' +
        cancelBtn +
        '        <button type="button" class="btn ' + okBtnClass + ' px-4" id="pkDialogOkBtn">' + (opts.okText || "OK") + '</button>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      document.body.appendChild(div);
      var modal = new bootstrap.Modal(div);
      var resolved = false;

      function finish(val) {
        if (resolved) return;
        resolved = true;
        modal.hide();
        div.addEventListener("hidden.bs.modal", function () {
          div.remove();
          resolve(val);
        }, { once: true });
      }

      div.querySelector("#pkDialogOkBtn").addEventListener("click", function () {
        if (mode === "prompt") {
          var inputEl = div.querySelector("#pkDialogInput");
          var val = inputEl.value.trim();
          if (opts.required !== false && !val) {
            div.querySelector("#pkDialogError").classList.remove("d-none");
            inputEl.focus();
            return;
          }
          finish(val);
        } else if (mode === "confirm") {
          finish(true);
        } else {
          finish(true);
        }
      });

      var cancelEl = div.querySelector("#pkDialogCancelBtn");
      if (cancelEl) {
        cancelEl.addEventListener("click", function () {
          finish(mode === "prompt" ? null : false);
        });
      }

      modal.show();
      if (mode === "prompt") {
        setTimeout(function () {
          var inp = div.querySelector("#pkDialogInput");
          if (inp) inp.focus();
        }, 250);
      }
    });
  }

  function pkAlert(message, title, variant) {
    return showDialog({ mode: "alert", title: title || "Notice", message: message, variant: variant || "primary" });
  }

  function pkConfirm(message, title, variant, okText) {
    return showDialog({ mode: "confirm", title: title || "Confirm Action", message: message, variant: variant || "warning", okText: okText || "Confirm" });
  }

  function pkPrompt(message, title, opts) {
    opts = opts || {};
    return showDialog({
      mode: "prompt",
      title: title || "Input Required",
      message: message,
      variant: opts.variant || "primary",
      inputLabel: opts.inputLabel,
      placeholder: opts.placeholder,
      defaultValue: opts.defaultValue,
      required: opts.required,
      okText: opts.okText || "Submit"
    });
  }

  function exportSeedJS() {
    var db = window.PK.store.loadDB();
    var content = "window.PK = window.PK || {};\n\nwindow.PK.seed = function () {\n  return " + JSON.stringify(db, null, 2) + ";\n};\n";
    var blob = new Blob([content], { type: "application/javascript;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "seed.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast("Downloaded seed.js! Replace website/assets/js/seed.js with this file before zipping.", "success");
  }

  function resetDemo() {
    pkConfirm("Restore all portal records (agents, customers, policies, applications, claims) to initial defaults?", "Restore Default Records", "warning", "Restore").then(function (ok) {
      if (ok) {
        window.PK.store.resetDB();
        toast("Default records restored.", "info");
        setTimeout(function () { window.location.reload(); }, 500);
      }
    });
  }

  function renderPolicyPreviewHTML(p, comp, opts) {
    opts = opts || {};
    comp = comp || {};
    var e = p.eligibility || {};
    var tid = "pkPolPrev_" + (opts.uid || p.id || "0");
    var fmtList = function (txt, iconCls) {
      if (!txt) return "<p class='small text-muted mb-0'>—</p>";
      var parts = String(txt)
        .split(/\s*;\s*/)
        .map(function (s) { return s.replace(/^\d+\.\s*/, "").replace(/\.$/, "").trim(); })
        .filter(Boolean);
      var ic = iconCls || "bi-check-circle-fill text-success";
      return '<ul class="list-unstyled small mb-0">' + parts.map(function (s) {
        return '<li class="d-flex align-items-start gap-2 mb-2"><i class="bi ' + ic + ' mt-1 flex-shrink-0"></i><span>' + s + '</span></li>';
      }).join("") + '</ul>';
    };
    var commBadge = opts.showCommission
      ? '<span class="badge bg-light text-dark border ms-1">' + p.commissionRate + '% Comm.</span>'
      : '';
    return (
      '<div class="pk-card p-3 p-md-4 mb-3 bg-teal-subtle border">' +
      '  <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">' +
      '    <div>' +
      '      <div class="d-flex flex-wrap gap-1 mb-2">' +
      '        <span class="badge bg-white text-teal border">' + p.category + '</span>' +
      '        <span class="badge bg-white text-dark border">UIN: ' + (p.uin || "IRDAI-REG-" + p.id) + '</span>' +
      '        <span class="badge bg-white text-dark border">' + (p.coverType || "Individual") + '</span>' +
      commBadge +
      '      </div>' +
      '      <h5 class="fw-bold text-dark mb-1">' + p.planName + '</h5>' +
      '      <div class="small text-muted">' + (comp.name || p.companyId) + ' &bull; Claim Settlement Ratio: <strong class="text-success">' + (comp.csr || "98.5%") + '</strong></div>' +
      '    </div>' +
      '    <div class="bg-white border rounded-3 px-3 py-2 text-end shadow-sm">' +
      '      <div class="small text-muted">Sum Insured</div>' +
      '      <div class="fw-bold text-teal fs-5">' + formatINR(p.sumInsured) + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="row g-2 small">' +
      '    <div class="col-6 col-md-3"><div class="bg-white border rounded p-2"><div class="text-muted" style="font-size:0.72rem;">Premium</div><div class="fw-bold text-dark">' + formatINR(p.premium) + '/yr</div></div></div>' +
      '    <div class="col-6 col-md-3"><div class="bg-white border rounded p-2"><div class="text-muted" style="font-size:0.72rem;">Policy Term</div><div class="fw-bold text-dark">' + p.term + '</div></div></div>' +
      '    <div class="col-6 col-md-3"><div class="bg-white border rounded p-2"><div class="text-muted" style="font-size:0.72rem;">Frequency</div><div class="fw-bold text-dark">' + (p.paymentFrequency || "Yearly") + '</div></div></div>' +
      '    <div class="col-6 col-md-3"><div class="bg-white border rounded p-2"><div class="text-muted" style="font-size:0.72rem;">Free-Look</div><div class="fw-bold text-dark">' + (p.freeLookPeriod || "15 Days") + '</div></div></div>' +
      '  </div>' +
      '</div>' +
      '<ul class="nav nav-pills small gap-1 mb-3" role="tablist">' +
      '  <li class="nav-item"><button class="nav-link active fw-semibold py-1 px-3" data-bs-toggle="tab" data-bs-target="#' + tid + '_ov" type="button"><i class="bi bi-info-circle me-1"></i>Overview</button></li>' +
      '  <li class="nav-item"><button class="nav-link fw-semibold py-1 px-3" data-bs-toggle="tab" data-bs-target="#' + tid + '_ben" type="button"><i class="bi bi-check2-circle me-1"></i>Benefits</button></li>' +
      '  <li class="nav-item"><button class="nav-link fw-semibold py-1 px-3" data-bs-toggle="tab" data-bs-target="#' + tid + '_el" type="button"><i class="bi bi-person-check me-1"></i>Eligibility</button></li>' +
      '  <li class="nav-item"><button class="nav-link fw-semibold py-1 px-3" data-bs-toggle="tab" data-bs-target="#' + tid + '_ex" type="button"><i class="bi bi-exclamation-circle me-1"></i>Exclusions</button></li>' +
      '  <li class="nav-item"><button class="nav-link fw-semibold py-1 px-3" data-bs-toggle="tab" data-bs-target="#' + tid + '_cl" type="button"><i class="bi bi-file-earmark-medical me-1"></i>Claims</button></li>' +
      '</ul>' +
      '<div class="tab-content small">' +
      '  <div class="tab-pane fade show active" id="' + tid + '_ov">' +
      '    <div class="pk-card p-3 mb-3"><h6 class="fw-bold mb-2">Plan Highlights</h6>' + fmtList(p.summary || p.benefits, "bi-check-circle-fill text-success") + '</div>' +
      '    <div class="pk-card p-3 bg-light">' +
      '      <div class="fw-bold text-teal mb-2"><i class="bi bi-check2-square me-1"></i>Before You Buy Checklist</div>' +
      '      <ol class="mb-0 ps-3">' +
      '        <li class="mb-1"><strong>Who can buy:</strong> Age ' + (e.minAge || 18) + '–' + (e.maxAge || 65) + ' yrs, Min Income ' + formatINR(e.minIncome || 0) + '</li>' +
      '        <li class="mb-1"><strong>What is covered:</strong> ' + formatINR(p.sumInsured) + ' (' + (p.coverType || "Individual") + ')</li>' +
      '        <li class="mb-1"><strong>What is not covered:</strong> See Exclusions tab &amp; waiting periods</li>' +
      '        <li class="mb-1"><strong>How much &amp; how long:</strong> ' + formatINR(p.premium) + ' (' + (p.paymentFrequency || "Yearly") + ') + ' + (p.gstPercent || 18) + '% GST</li>' +
      '        <li><strong>Free-look period:</strong> ' + (p.freeLookPeriod || "15 Days") + ' to cancel after buying</li>' +
      '      </ol>' +
      '    </div>' +
      '  </div>' +
      '  <div class="tab-pane fade" id="' + tid + '_ben"><div class="pk-card p-3 mb-3"><h6 class="fw-bold mb-2 text-success">Included Benefits</h6>' + fmtList(p.benefits, "bi-check-circle-fill text-success") + '</div><div class="pk-card p-3 bg-light"><h6 class="fw-bold mb-2">Terms &amp; Conditions</h6>' + fmtList(p.terms, "bi-dot text-teal") + '</div></div>' +
      '  <div class="tab-pane fade" id="' + tid + '_el"><div class="row g-2">' +
      '    <div class="col-6"><div class="pk-card p-3"><div class="text-muted">Entry Age</div><div class="fw-bold fs-6">' + (e.minAge || 18) + '–' + (e.maxAge || 65) + ' years</div></div></div>' +
      '    <div class="col-6"><div class="pk-card p-3"><div class="text-muted">Min Annual Income</div><div class="fw-bold fs-6">' + formatINR(e.minIncome || 0) + '</div></div></div>' +
      '    <div class="col-6"><div class="pk-card p-3"><div class="text-muted">Smoker Allowed</div><div class="fw-bold">' + (e.smokerAllowed !== false ? "Yes" : "No") + '</div></div></div>' +
      '    <div class="col-6"><div class="pk-card p-3"><div class="text-muted">Pre-Existing Diseases</div><div class="fw-bold">' + (e.preExistingAllowed !== false ? "Covered (with waiting period)" : "Excluded") + '</div></div></div>' +
      (e.maxVehicleAge ? '<div class="col-12"><div class="pk-card p-3"><div class="text-muted">Vehicle Eligibility</div><div class="fw-bold">' + (e.vehicleTypes || ["Private Car"]).join(", ") + ' (Max Age: ' + e.maxVehicleAge + ' years)</div></div></div>' : '') +
      '  </div></div>' +
      '  <div class="tab-pane fade" id="' + tid + '_ex"><div class="pk-card p-3 mb-3"><h6 class="fw-bold mb-2 text-danger">Exclusions &amp; Waiting Periods</h6>' + fmtList(p.exclusions, "bi-x-circle-fill text-danger") + '</div><div class="pk-card p-3 bg-light"><strong>Co-Pay / Sub-Limits:</strong> ' + (p.copay || "As per policy schedule") + '</div></div>' +
      '  <div class="tab-pane fade" id="' + tid + '_cl"><div class="pk-card p-3 mb-3"><h6 class="fw-bold mb-2">Claim Process &amp; Timeline</h6>' + fmtList(p.claimProcess || "Intimate insurer/agent within 24–48 hours with policy number & supporting documents.", "bi-arrow-right-circle-fill text-teal") + '<div class="mt-2 pt-2 border-top"><strong>Brochure:</strong> <code>' + (p.brochure || "Policy_Brochure.pdf") + '</code></div></div><div class="alert alert-secondary py-2 mb-0"><strong>IRDAI Disclosure:</strong> Insurance is the subject matter of solicitation. Non-guaranteed returns (if any) are illustrative only. Terms &amp; conditions apply.</div></div>' +
      '</div>'
    );
  }

  window.PK.ui = {
    formatINR: formatINR,
    statusBadge: statusBadge,
    toast: toast,
    alert: pkAlert,
    confirm: pkConfirm,
    prompt: pkPrompt,
    openDocumentModal: openDocumentModal,
    renderPolicyPreviewHTML: renderPolicyPreviewHTML,
    requireAuth: requireAuth,
    logout: logout,
    initShell: initShell,
    refreshTopbar: renderTopbar,
    exportSeedJS: exportSeedJS,
    resetDemo: resetDemo
  };
})();
