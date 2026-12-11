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
    window.PK.store.clearSession();
    window.location.href = "../index.html";
  }

  var _currentTitle = "";

  function renderTopbar(pageTitle) {
    if (pageTitle) _currentTitle = pageTitle;
    var session = window.PK.store.getSession();
    var topbar = document.getElementById("pkTopbar");
    if (!topbar || !session) return;
    topbar.innerHTML =
      '<div class="d-flex align-items-center gap-2">' +
      '  <button class="btn btn-sm btn-outline-secondary d-lg-none" onclick="document.getElementById(\'pkSidebar\').classList.toggle(\'show\')"><i class="bi bi-list fs-5"></i></button>' +
      '  <h5 class="mb-0 fw-bold">' + _currentTitle + '</h5>' +
      '</div>' +
      '<div class="d-flex align-items-center gap-3">' +
      '  <span class="badge bg-light text-dark border d-none d-md-inline-flex align-items-center gap-1 px-2 py-1">' +
      '    <i class="bi bi-person-check-fill text-success"></i> ' + session.name + ' <span class="text-muted">(' + session.id + ')</span>' +
      '  </span>' +
      '  <a href="profile.html" class="btn btn-sm btn-outline-pk"><i class="bi bi-person-gear me-1"></i>Profile</a>' +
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
      counts.claims = db.claims.filter(function (c) { return c.status === "Pending"; }).length;
    } else if (role === "agent") {
      counts.applications = db.applications.filter(function (a) { return a.agentId === session.id && (a.status === "Pending" || a.status === "Query"); }).length;
      counts.claims = db.claims.filter(function (c) { return c.agentId === session.id && (c.status === "Pending" || c.status === "Query"); }).length;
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

      var todayStr = window.PK.store.todayStr();
      var previewLink = (db.links || []).find(function (l) {
        return l.status === "Active" && (!l.expiresAt || l.expiresAt >= todayStr);
      });
      var previewToken = previewLink ? previewLink.token : "PK-LNK-SNEHA01";

      sidebar.innerHTML =
        '<div class="pk-sidebar-header">' +
        '  <a href="../index.html" class="pk-brand-badge"><span class="pk-brand-icon"><i class="bi bi-shield-fill-check"></i></span><span>PolicyKart</span></a>' +
        '  <div class="small text-muted mt-1 fw-medium">' + roleLabel + '</div>' +
        '</div>' +
        '<div class="pk-sidebar-nav">' +
        '  <div class="pk-nav-section">Workspace</div>' + navHtml +
        '  <div class="pk-nav-section mt-3">Customer Journey</div>' +
        '  <a href="../policy-link.html?token=' + previewToken + '" class="pk-nav-link text-teal"><i class="bi bi-link-45deg"></i><span>Preview Customer Link</span></a>' +
        '</div>' +
        '<div class="p-3 border-top">' +
        '  <button class="btn btn-sm btn-outline-danger w-100 mb-2" onclick="PK.ui.logout()"><i class="bi bi-box-arrow-right me-1"></i>Sign Out</button>' +
        '  <div class="text-center"><button type="button" class="btn btn-link btn-sm text-muted text-decoration-none p-0" style="font-size:0.75rem;" onclick="PK.ui.resetDemo()">Restore Default Records</button></div>' +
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

    return { session: session, db: db };
  }

  function resetDemo() {
    if (confirm("Restore all portal records (agents, customers, policies, applications, claims) to initial defaults?")) {
      window.PK.store.resetDB();
      toast("Default records restored.", "info");
      setTimeout(function () { window.location.reload(); }, 500);
    }
  }

  window.PK.ui = {
    formatINR: formatINR,
    statusBadge: statusBadge,
    toast: toast,
    openDocumentModal: openDocumentModal,
    requireAuth: requireAuth,
    logout: logout,
    initShell: initShell,
    refreshTopbar: renderTopbar,
    resetDemo: resetDemo
  };
})();
