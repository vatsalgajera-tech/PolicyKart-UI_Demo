# 1. Project Introduction

PolicyKart is a web-based, agent-centric insurance sales and management platform. It moves the agent-customer relationship from phone calls, WhatsApp messages and paper forms onto one digital system. Unlike marketplaces where customers browse and buy alone, PolicyKart keeps the agent in control: the agent adds customers, selects from the policies filtered for their eligibility, shares them as a personalized link, and manages the sale through to claims. Companies and policies are added by the admin.

It covers the full insurance lifecycle (agent onboarding, policy catalogue management, eligibility-based policy filtering, link sharing, application and payment, agent approval, customer account creation, claims, and agent earnings) across three insurance types: **Life, Vehicle, Health**.

---

# 2. Problems & Solution

### 2.1 Problem

Insurance agents usually sell through phone calls, WhatsApp messages or paper forms. This leads to:

- **Irrelevant options:** customers receive too many policies that do not match their need.
- **Wrong recommendations:** eligibility is checked by hand, so customers are offered policies they do not qualify for.
- **Scattered documents:** Agents currently have to chase customers manually for required documents through in-person visits, phone calls, and messages, which is time-consuming, inconsistent, and hard to track.
- **Repeated manual work:** the agent sends the same details to each customer one by one.
- **No follow-up visibility:** the agent cannot tell whether the customer saw the offer.
- **No single record:** there is no one place to track applications, payments, approvals and earnings.

Existing online marketplaces **do not solve** this. They are built for self-service, where the platform owns the customer and the customer sees a large catalogue.

### 2.2 Solution

The agent adds each customer's basic details and insurance need, collected online, at an event or by phone. The policy list is filtered automatically by the customer's details, and the agent sends a personalized link showing only the eligible policies. The customer completes everything in one flow:

1. Opens the link and compares the recommended policies.
2. Selects a policy and fills in the application.
3. Uploads the required documents.
4. Submits the form — the system checks the customer's mobile number: if new, they set a personal password; if already registered, they log in.
5. The filled application(s) are saved as **Draft** in their Customer Dashboard, where they can review and pay online to submit for agent review.

The agent then reviews the application and approves it, rejects it, or raises a query. The customer uses one dashboard to track applications, payments, claims and policies from all agents. The agent earns commission on each approved policy.

### 2.3 Key Benefits

- **Agent:** one link replaces repeated messages and scattered documents (e.g. policy pdfs), policies are filtered by eligibility before recommending, link-open tracking guides follow-ups, and applications, payments and earnings sit in one record.
- **Customer:** a short list of eligible policies instead of too many options, one guided flow from comparison to payment, and all policies managed in one dashboard.
- **Admin:** companies and policies managed in one place, only verified agents can sell, and full oversight of agents, customers, applications, payments, claims and revenue.

---

# 3. Product Overview

PolicyKart is a web portal with **three connected parts**:

| Role | What they do on the platform |
| --- | --- |
| **Admin** | Adds and manages insurance companies and policies, verifies agents company by company, and monitors agents, customers, applications, payments, claims and revenue. |
| **Agent** | Selects the companies they work with, adds customers and selects from eligible policies, shares a personalized policy link, gives the final approval on applications, and tracks earnings. |
| **Customer** | Reviews eligible policies through the link, applies, pays online, and tracks policies, payments and claims from a personal dashboard. |

### 3.1 Revenue Model

| Who | How they earn |
| --- | --- |
| **Agent** | Commission on each policy sold. Gross commission = `Premium × Commission Rate %`. First, the **Platform Charge** is deducted from gross commission; then **GST** and **TDS** are deducted from the remaining amount (`Gross - Platform Charge`), and the rest is the agent's net earning. |
| **PolicyKart** | Registration fee from each agent (one time charge) and a platform charge on each policy sold. |

---

# 4. Roles and Responsibilities

The system consists of three primary roles: **Administrator, Insurance Agent, and Customer**. Each role is assigned specific responsibilities and access permissions to ensure efficient management of insurance policies, customer applications, and claim-related activities.

### 4.1 Administrator

The Administrator is responsible for managing and monitoring the overall platform operations.

- **Registration:** Create and manage insurance agent accounts.
- **Verification:** Review agent credentials and verify agents company by company before granting access.
- **Management:** View, update, and manage registered agents.
- **Company and Policy Management:** Add and manage insurance companies and policies, including commission rates and eligibility rules.
- **Activity Monitoring:** Monitor agent, customer, application, payment and claim activity and maintain platform-level oversight.
- **Revenue Management:** Set platform charges and tax rates, and monitor registration fees, commissions and platform revenue.

### 4.2 Insurance Agent

The Insurance Agent is responsible for managing customers, assisting them with eligible policies, and processing policy applications.

- **Company Selection:** Select the companies to work with and view their policies.
- **Customer Management:** Add customers with basic details and insurance need, and maintain their requirements.
- **Policy Recommendation:** Recommend suitable policies, automatically filtered by the customer's eligibility.
- **Personalized Communication:** Generate and send personalized policy recommendation messages.
- **Document Generation:** Generate pre-policy documents, application forms, and supporting PDF documents.
- **Application Processing:** Review customer applications and submitted documents.
- **Application Decision:** Approve, reject, or request additional information or corrections.
- **Customer Communication:** Send application updates, queries, and notifications to customers.
- **Policy Record Management:** Maintain and track approved policy records.
- **Claim Management:** Review, approve, reject or raise queries on claims.
- **Earnings:** View commission earned on each policy and the deductions.

### 4.3 Customer

The Customer is responsible for exploring insurance recommendations, submitting applications, and managing policy-related activities.

- **Account Management:** Set a personal password upon submitting the proposal form if new (checked by mobile number), or sign in if already registered, and manage personal information.
- **Policy Recommendations:** Receive and review personalized insurance recommendations.
- **Policy Application:** Apply for suitable insurance policies.
- **Document Submission:** Upload required documents for policy verification and processing.
- **Application Tracking:** Monitor application status and respond to requests for additional information.
- **Policy Management:** View policy confirmations and access policy-related records from all agents.
- **Claim Submission:** Submit insurance claims through the platform.
- **Claim Tracking:** Monitor claim status and view detailed claim information.

---

# 5. User Stories

### 5.1 Authentication and Role Management

| ID | User Story |
| --- | --- |
| AUTH-1 | As an **Admin**, I want to log in securely so that I can access the admin dashboard. |
| AUTH-2 | As an **Agent**, I want to log in only after admin verification so that only trusted agents use the platform. |
| AUTH-3 | As a **Customer**, I want to log in with my customer ID and password so that I can see my own data. |

### 5.2 Admin Module

| ID | User Story |
| --- | --- |
| ADM-1 | As an **Admin**, I want to add a new agent (name, email, mobile, license/ID details, companies) so that they can onboard in person. |
| ADM-2 | As an **Admin**, I want to verify, approve, reject or suspend agents, and approve or reject each company they selected, so that I control who can sell which company's policies. |
| ADM-3 | As an **Admin**, I want to view all agents with status filters so that I can manage them easily. |
| ADM-4 | As an **Admin**, I want to see total amounts (premium collected, per-agent and overall) so that I can track revenue. |
| ADM-5 | As an **Admin**, I want to view all customers, applications and payments across agents so that I have full oversight. |
| ADM-6 | As an **Admin**, I want a dashboard with key stats (agents, customers, applications, premium collected, platform revenue) so that I get a quick overview. |
| ADM-7 | As an **Admin**, I want to add and manage insurance companies so that agents can choose the companies they work with. |
| ADM-8 | As an **Admin**, I want to add, edit and deactivate policies under each company (type, coverage, premium, term, benefits, terms, commission rate) so that the catalogue stays current. |
| ADM-9 | As an **Admin**, I want to define eligibility rules for each policy by insurance type so that policies can be filtered by customer details. |
| ADM-10 | As an **Admin**, I want to manage insurance categories (Life, Vehicle, Health) so that policies are grouped correctly. |

### 5.3 Companies and Policies

| ID | User Story |
| --- | --- |
| AGT-1 | As an **Agent**, I want to register with my details and documents, select the companies I work with and pay a one-time registration fee so that the admin can verify me. |
| AGT-2 | As an **Agent**, I want to view the policies of the companies I am approved for so that I know what I can sell. |
| AGT-3 | As an **Agent**, I want to request approval for more companies later so that I can expand what I sell. |
| AGT-4 | As an **Agent**, I want a dashboard summary (customers, pending applications, approved, payments received, earnings) so that I can prioritize work. |

### 5.4 Agent Customer Management

| ID | User Story |
| --- | --- |
| CUS-1 | As an **Agent**, I want to add a customer (name, mobile number, basic details, required insurance type) collected online, at an event or by phone, so that I can start the sales process. |
| CUS-2 | As an **Agent**, I want to view, search and filter my customer list by status so that I can follow up. |
| CUS-3 | As an **Agent**, I want an application to appear in my Applications list with status **Pending** as soon as the customer's payment succeeds, so that I can review it and approve it, reject it or raise a query. |
| CUS-4 | As an **Agent**, I want the system to recognize an existing customer by mobile number so that I add them to my list instead of creating a duplicate. |

### 5.5 Policy Link Sharing

| ID | User Story |
| --- | --- |
| LNK-1 | As an **Agent**, I want to select a customer and see only the policies they are eligible for (from the companies I am approved for), then select from them (e.g. 5 vehicle policies) and generate a unique link so that the customer sees only relevant options. |
| LNK-2 | As an **Agent**, I want a message template ("Hey X, here are the policies you should consider…" plus the link) that I can edit and send via WhatsApp, SMS or email so that outreach is fast and personal. |
| LNK-3 | As an **Agent**, I want to track whether the customer opened the link so that I know when to follow up. |
| LNK-4 | As an **Agent**, I want links to expire or be revocable so that outdated offers are not used. |

### 5.6 Customer Policy Journey (via Link)

| ID | User Story |
| --- | --- |
| CJ-1 | As a **Customer**, I want to open the link and see the list of recommended policies so that I can compare options. |
| CJ-2 | As a **Customer**, I want to click a policy and view its full details (coverage, premium, benefits, exclusions, term) so that I can decide with confidence. |
| CJ-3 | As a **Customer**, I want to select one or more policies so that I can buy what I need. |

### 5.7 Application

| ID | User Story |
| --- | --- |
| APP-1 | As a **Customer**, I want to upload supporting documents (PDF/JPG/PNG) so that the agent can verify them. |
| APP-2 | As a **Customer**, I want to see the final payable amount (premium plus taxes/fees, for all selected policies) before paying so that there are no surprises. |
| APP-3 | As a **Customer**, I want to save my progress and resume later so that I don't lose data. |

### 5.8 Payment

| ID | User Story |
| --- | --- |
| PAY-1 | As a **Customer**, I want a **Make Payment** button below the summary so that I can pay online. |
| PAY-2 | As a **Customer**, I want a payment confirmation and receipt so that I have proof. |
| PAY-3 | As a **System**, I want to save a successful payment in the database and change the application status to **Pending**, so that the agent can start the review. |
| PAY-4 | As a **Customer**, I want to retry after a failed payment without refilling the application so that it is hassle-free. |

### 5.9 Agent Review and Approval

| ID | User Story |
| --- | --- |
| REV-1 | As an **Agent**, I want to review each application with its details, documents and payment status so that I can make a decision. |
| REV-2 | As an **Agent**, I want to **Approve** an application so that the insurance is issued and a unique policy number is generated. |
| REV-3 | As an **Agent**, I want to **Raise a Query** with a comment on an application so that the customer can correct or add information. |
| REV-4 | As a **Customer**, I want to be notified when my application is approved, rejected or has a query, and reply to a query so that my application moves forward. |
| REV-5 | As an **Agent**, I want to **Reject** an application with a required reason so that the customer is informed. |

### 5.10 Customer Account Creation

| ID | User Story |
| --- | --- |
| ACC-1 | As a **System**, I want to check the customer's mobile number on proposal form submission, save the application as Draft, and redirect a new customer to the password creation screen (or prompt an existing customer to sign in) so that they can access their dashboard and complete payment. |
| ACC-2 | As a **Customer**, I want to set my personal password right after submitting my proposal form (with my email/Customer ID as username) and receive confirmation via SMS/email so that I can log in anytime and pay for my Draft applications. |
| ACC-3 | As a **Customer**, if my account is provisioned with a temporary password instead of immediate setup, I want to be forced to change it on first login so that my account is secure. |
| ACC-4 | As a **System**, if the customer's mobile number already has an account with a password, I want to add the new application to that account and keep their existing login instead of creating new credentials. |

### 5.11 Customer Dashboard

| ID | User Story |
| --- | --- |
| DSH-1 | As a **Customer**, I want an **Overview** page (active policies from all agents, pending applications, recent payments) so that I see my status at a glance. |
| DSH-2 | As a **Customer**, I want **Track Application** with a status timeline so that I know where my application stands. |
| DSH-3 | As a **Customer**, I want **Payment Details** (history, receipts, downloads) so that I can manage my records. |
| DSH-4 | As a **Customer**, I want **Policy Details** (coverage, premium, validity, policy document download) for every policy I own, whichever agent sold it, so that I can view what I own. |
| DSH-5 | As a **Customer**, I want to **Apply for a Claim** with a form and documents so that I can get support when needed. |
| DSH-6 | As a **Customer**, I want to track claim status so that I know the progress. |
| DSH-7 | As a **Customer**, I want to manage my profile so that my details stay updated. |

### 5.12 Claims

| ID | User Story |
| --- | --- |
| CLM-1 | As a **Customer**, I want to raise a claim against an active policy with incident details and documents so that I can request settlement. |
| CLM-2 | As an **Agent**, I want to review, approve (with approved amount), reject (with reason) or raise queries on claims so that claims are processed properly. |
| CLM-3 | As an **Admin**, I want to view claims across all agents so that I have oversight. |

### 5.13 Earnings and Revenue

| ID | User Story |
| --- | --- |
| EAR-1 | As a **System**, I want to calculate the commission on each approved policy using the commission rate set on that policy so that the agent's earning is recorded. |
| EAR-2 | As a **System**, I want to deduct the platform charge, GST and TDS from the commission so that the agent's net earning is correct. |
| EAR-3 | As an **Agent**, I want to view my earnings per policy (commission, deductions and net amount) so that I know what I have earned. |
| EAR-4 | As an **Admin**, I want to set the platform charge, GST and TDS rates so that deductions can change without code changes. |
| EAR-5 | As an **Admin**, I want to view registration fees and platform charges, per agent and overall, so that I can track platform revenue. |

---

# 6. Non-Functional Requirements

### 6.1 Security

| ID | Requirement |
| --- | --- |
| NFR-1 | All traffic between users and the system must use HTTPS. |
| NFR-2 | Passwords must be stored hashed, never in plain text. New customers set their own password immediately after successful payment; any temporary/auto-generated password must be random and forced to change on first login. |
| NFR-3 | Access must be role-based. An agent sees only their own customers, applications and earnings, a customer sees only their own data, and only the admin sees all agents, customers and revenue. |
| NFR-4 | Policy links must use unguessable unique tokens and stop working when they expire or are revoked. |
| NFR-5 | Uploaded documents must be limited to PDF, JPG and PNG with a maximum file size, and must be accessible only to the customer, the agent handling the application, and the admin. |
| NFR-6 | Card and bank details must be handled only by the payment gateway and never stored in PolicyKart. |
| NFR-7 | User sessions must expire after a period of inactivity, and repeated failed logins must be limited. |

### 6.2 Privacy and Compliance

| ID | Requirement |
| --- | --- |
| NFR-8 | The system must record the customer's consent to store and share their data, and follow the applicable Indian data protection law. |
| NFR-9 | Sensitive data (KYC numbers, medical details, bank details) must be shown only where needed and masked elsewhere. |
| NFR-10 | Application, policy, payment and claim records must be retained for the period required by law and must not be deleted by users. |

### 6.3 Performance

| ID | Requirement |
| --- | --- |
| NFR-11 | Target: pages should load within 3 seconds under normal load, and the policy link page within 3 seconds on a mobile network. |
| NFR-12 | The policy list for a customer (eligibility filtering) should appear within 2 seconds. |
| NFR-13 | Dashboards and reports with large data must use pagination and filters instead of loading everything at once. |

### 6.4 Availability and Reliability

| ID | Requirement |
| --- | --- |
| NFR-14 | Data must be backed up daily, and the system must be restorable from backup. |
| NFR-15 | A successful payment must be recorded exactly once, even if the payment gateway sends its confirmation more than once, and a failed payment must never create an application in Pending status. |
| NFR-16 | A customer's saved application progress must not be lost if the browser closes or the session ends. |
| NFR-17 | If an SMS or email fails to send, the system must retry and log the failure. |

### 6.5 Scalability and Maintainability

| ID | Requirement |
| --- | --- |
| NFR-18 | The system must handle growth in agents, customers, policies and applications without redesign. |
| NFR-19 | Commission rates, eligibility rules, platform charge, GST and TDS rates must be configurable by the admin without code changes. |
| NFR-20 | Every approval, rejection, query, status change and commission calculation must be logged with the user and the time (audit trail). |

# 7. Diagrams

### 7.1 Workflow Diagram

policykart_end_to_end_flow_v10.png

### 7.2 System Architecture Diagram

policykart_system_architecture_v3.png

### 7.3 ER Diagram

---

# 8. Web Application Pages

### 8.1 Common Pages

| Page | What the page does | Functionality | Buttons and what each does |
| --- | --- | --- | --- |
| 1. Login | Lets Admins, verified Agents and Customers sign in | Role tabs; ID/email and password check; blocks Pending, Rejected and Suspended agents with a message; forces a password change on first login for temporary-password customer accounts; forgot-password | **Role tabs**: choose Admin/Agent/Customer
**Show/Hide password**: toggles visibility
**Login**: validates and opens the role's dashboard
**Forgot Password**: starts link reset
**Register as Agent**: opens Registration |
| 2. Registration | Lets agents create an account with details and documents, choose the companies they work with and pay the one-time registration fee; stays Pending until admin verifies | Form validation; license/ID document upload; company selection with the agent code given by each company; registration fee payment; creates agent with status Pending; notifies admin | **Upload Document**: attaches license/ID proof
**Select Companies**: chooses the companies the agent works with and enters the agent code for each
**Show/Hide password**: toggles visibility
**Pay and Submit**: pays the one-time registration fee and saves agent as Pending
**Reset**: clears the form
**Back to Login**: returns to Login |
| 2b. Create Password (Post-Payment) | Lets a customer set their personal password immediately after a successful policy payment | Pre-fills default email/username and displays Customer ID; shows payment summary and printable receipt; validates matching password (`mustChangePassword = false`), signs the customer in, and opens Customer Dashboard | **View / Print Payment Receipt**: opens printable payment receipt
**Show/Hide password**: toggles visibility
**Save Password & Open Customer Dashboard**: saves personal password and logs in directly |

### 8.2 Admin Module Pages

| Page | What the page does | Functionality | Buttons and what each does |
| --- | --- | --- | --- |
| 3. Dashboard | Shows overall activity and key stats | Cards for agents, customers, applications, claims, premium collected, platform revenue; revenue chart (registration fees and platform charges); applications-by-status chart; top agents; pending agent list | **Date range**: reloads stats for the period
**Stat card click**: opens the matching list
**Verify Now**: opens the pending agent
**View All Agents**: opens Agents (Pending)
**Export Report**: downloads CSV/PDF
**Refresh**: reloads figures |
| 4. Agents | Lists all registered agents with status filters; admin verifies License/KYC document and verifies agents company by company, rejects or suspends | Search; status tabs (All, Pending, Approved, Rejected, Suspended); agent detail drawer with document verification (Approve Doc / Reject Doc while unapproved; approved documents cannot be rejected), selected companies with their status, and registration fee status; premium per agent | **Add Agent**: opens Add Agent
**Status tabs**: filter the list
**View**: opens detail, documents and companies
**Approve Doc / Reject Doc**: verifies License/KYC document (`Reject Doc` is hidden once approved)
**Verify and Approve**: agent can log in
**Approve Company**: allows the agent to sell that company's policies
**Reject Company**: asks reason, notifies agent
**Reject**: asks reason, notifies agent
**Suspend**: blocks login (confirmation)
**Reactivate**: restores a suspended agent
**Download Document**: gets license/ID file
**Export**: downloads CSV |
| 6. Companies | Lets the admin add and manage insurance companies | Search and type filter; policy count and approved agent count per company | **Add Company**: opens popup (name, insurance types, logo, contact)
**Edit**: changes company details
**View**: company detail with policies and approved agents
**Activate/Deactivate**: shows or hides company platform-wide
**Export**: downloads CSV |
| 7. Policies | Lets the admin add and manage policies of all companies, with commission rate and eligibility rules | Add, edit, deactivate; filters by company, category, status; fields: coverage, premium, term, benefits, exclusions, terms, brochure, commission rate, eligibility rules | **Add Policy**: opens form
**Edit**: changes policy
**View**: opens full policy detail
**Disable/Enable**: hides or restores policy
**Duplicate**: copies as a new draft
**Upload Brochure**: attaches PDF
**Save Policy**: validates and saves
**Filters/Clear**: apply or reset filters
**Export**: downloads CSV |
| 8. Categories | Lets the admin manage insurance categories (Life, Vehicle, Health) | Add, edit, activate/deactivate; delete only if no policy uses it | **Add Category**: opens popup
**Edit**: changes name, description, icon
**Activate/Deactivate**: shows or hides in policy forms and filters
**Delete**: removes unused category (confirmation)
**Save**: saves popup |
| 9. Customers | Shows all customers added by agents, with their agents | Search; filters by agent, type, status; customer detail with applications, policies, payments, claims | **View**: opens customer detail
**Filter by Agent**: one agent's customers
**Export**: downloads CSV |
| 10. Applications | Shows submitted applications | Filters by status, agent, date; detail with documents and timeline (read-only) | **View**: opens application detail
**Download Documents**: file of uploads
**Filters/Clear**: apply or reset
**Export**: downloads CSV |
| 11. Payments | Shows payment history | Summary cards (total, today, month, failed); per-agent totals; transaction table (premiums and agent registration fees) | **View Receipt**: opens receipt
**Filters**: date, agent, status, type
**View Agent Totals**: per-agent revenue
**Export**: downloads CSV |
| 12. Claims | Shows customer claim details | Filters by status, agent, date; claim detail with structured summary grid, documents and timeline history; oversight actions (Revise/Approve Payout, Mark Settled, Under Investigation, Raise Query, Reject — Raise Query & Reject hidden once Approved) | **View**: opens claim detail
**Filters/Clear**: apply or reset
**Export**: downloads CSV |
| 13. Revenue and Commissions | Shows platform revenue and manages the deduction rates | Cards: registration fees collected, platform charges collected, total commission paid to agents, GST and TDS deducted; commission table per agent and policy; rate settings for platform charge, GST and TDS | **Date range**: reloads figures for the period
**Filters**: agent, company, status
**View Details**: breakdown of one commission (commission, platform charge, GST, TDS, net)
**Edit Rates**: changes platform charge, GST and TDS (applies to new commissions)
**Export**: downloads CSV |
| 13b. Reports | Centralized download center for all authorized platform data | Cards for Agents, Companies, Policies, Customers, Applications, Payments, Claims, and Revenue & Commissions; printable payment receipts table | **Download CSV**: exports each dataset
**Download All CSVs**: exports all 8 reports
**Receipt / PDF**: opens printable payment receipt |
| 14. Profile | Lets the admin update the profile and change the password | Profile form; change-password form with validation | **Save Profile**: updates details
**Change Password**: updates password
**Logout**: ends session |

### 8.3 Agent Module Pages

| Page | What the page does | Functionality | Buttons and what each does |
| --- | --- | --- | --- |
| 15. Dashboard | Shows agent activity and analysis | Cards: customers, pending, approved, payments, claims, links sent, earnings; side-by-side Sales & Net Earnings bar chart and Applications by Category doughnut chart; scrollable "needs action" list; links not opened | **Stat card click**: opens the page
**Review**: opens pending application
**Send Reminder**: WhatsApp reminder for unopened link
**Add Customer**: opens add popup
**New Link**: opens Control Panel
**Date range**: updates stats |
| 16. My Companies | Shows the companies the agent works with and their approval status | Company list with status (Pending, Approved, Rejected), agent code and policy count; request for more companies | **Filter tabs**: All, Pending, Approved, Rejected
**Request Company**: selects another company to work with (needs admin approval)
**View Policies**: policies of that company (approved companies only) |
| 17. Policies | Shows policies of the companies the agent is approved for | Category and company filters; policy detail with coverage, premium, term, benefits, exclusions, terms, brochure, commission rate and eligibility rules | **View**: customer-side preview and policy detail
**Download Brochure**: gets the PDF
**Filters/Clear**: apply or reset filters |
| 18. Customers | Lets the agent add and manage customers | Add (name, mobile, basic details, required insurance type); search; status filter (New, Link Sent, Opened, Applied, Active) | **Add Customer**: opens popup; if the mobile number already exists, adds that customer to my list
**Edit**: changes customer details
**View**: customer history
**Send Link**: opens Control Panel with customer chosen and eligible policies shown
**WhatsApp**: opens chat
**Delete**: removes if no applications |
| 19. Control Panel | Select a customer, select from their eligible policies, generate the message and unique link, send it, follow up | Policy list auto-filtered by the selected customer's details and insurance type, from approved companies only; link expiry; editable message template; link history with opened status; revoke or extend | **Select Customer**: chooses the customer and loads their eligible policies
**Select All/Clear**: ticks or unticks policies
**Generate Link**: creates unique link and message
**Copy Link**: copies to clipboard
**Send via WhatsApp**: opens WhatsApp with message
**Send via SMS or Email**: sends the message and link directly
**Extend Expiry**: changes expiry date
**Revoke**: invalidates link
**Resend/Remind**: sends again
**Preview**: shows customer view |
| 20. Applications | Shows applications and status; agent approves, rejects or raises a query | Filters; review screen with details, documents, payment status and query history | **Review**: opens application
**Preview/Download Document**: views files
**Approve**: issues policy, generates a unique policy number, records the commission and sends the policy documents to the customer
**Raise Query**: sends comment to customer
**Reject**: reason required, notifies customer
**Generate PDF**: application form/pre-policy PDF
**Filter tabs**: Pending, Approved, Rejected, Query |
| 21. Payments | Shows payment history | Totals (received, month, failed); transaction table | **View Receipt**: opens receipt
**Filters**: date, status
**Export**: CSV |
| 22. Earnings | Shows the commission the agent has earned and every deduction | Cards: net earnings, this month, pending; table per policy with commission, platform charge, GST, TDS and net amount | **Filters**: company, date, status
**View Breakdown**: shows the calculation for one policy
**Export**: CSV |
| 23. Claims | Shows customer claim requests | Status filters; claim detail with incident, documents, comment history | **View**: opens claim
**Preview/Download Document**: views files
**Approve**: sets approved amount, notifies customer
**Reject**: reason required
**Raise Query**: asks for more information
**Filters**: status, date |
| 23b. Reports | Centralized download center for the agent's authorized data | Cards for My Companies, Authorized Policies, My Customers, My Applications, My Payments, My Claims, and My Earnings; printable customer payment receipts table | **Download CSV**: exports each dataset
**Download All My CSVs**: exports all 7 reports
**Receipt / PDF**: opens printable customer payment receipt |
| 24. Profile | Lets the agent update the profile and change the password | Profile form (license number read-only); change-password form | **Save Profile**: updates details
**Change Password**: updates password
**Logout**: ends session |

### 8.4 Customer Module Pages

| Page | What the page does | Functionality | Buttons and what each does |
| --- | --- | --- | --- |
| 25. Dashboard | Shows an overview of the customer's activity and account | Cards: active policies from all agents, pending applications, open claims, recent payments; status timeline; alerts for agent queries, expiring policies, and pending unpaid cart policies; forced password change on first login (for temporary-password accounts) | **Card click**: opens the related page
**Pay Now / Retry Pay / Remove**: pays or removes unpaid cart drafts
**Respond to Query**: opens the application to reply
**Track**: shows application timeline
**Apply for Claim**: opens claim form
**Change Password (first login)**: saves new password and unlocks dashboard |
| 26. My Applications | Shows submitted applications with their status | Status list (Draft, Pending, Query, Approved, Rejected); timeline; agent comments; direct payment & retry for saved drafts | **View/Track**: opens detail and timeline
**Pay Now / Retry Pay**: pays unpaid or failed draft directly via payment gateway
**Remove**: deletes unpaid draft
**Respond to Query**: replies and resubmits
**Upload Document**: adds files
**Download Application PDF**: gets submitted form |
| 27. Policies | Shows approved policies from all agents and policies offered by agents | Tabs: Active, Recommended (offered by my agents), Expired; policy cards with coverage, premium, validity | **Tabs**: switch lists
**View Details**: opens policy details (or Recommended Offer modal with agent info & point-wise benefits)
**Download Policy Document**: PDF
**Raise Claim**: opens claim form for that policy |
| 28. Payments | Shows payment history | Transaction list with status; receipts | **View Receipt**: opens receipt
**Download Receipt**: PDF
**Filters**: date, status |
| 29. Claims | Lets the customer view the claimable amount and submit claims | Claimable amount per active policy; claim form (policy, incident date, description, amount, documents); status tracking | **Apply for Claim**: opens form
**Upload Documents**: attaches evidence
**Submit Claim**: sends to agent
**Save Draft**: keeps unsent
**Track**: claim status timeline
**Respond to Query**: replies with details |
| 29b. Reports & Documents | Centralized download center for the customer's own data and uploaded files | Cards for My Policies, My Applications, My Payments, and My Claims; Policy Certificates, Application PDFs, Payment Receipts, and Uploaded KYC/Application/Claim files | **Download CSV**: exports each dataset
**Download All My CSVs**: exports all 4 reports
**Policy PDF / Application PDF / Receipt / View & Download**: opens printable PDFs and uploaded documents |
| 30. Profile | Lets the customer view and update personal information and change their password | Profile view and edit; customer ID read-only; password change | **Edit Profile**: makes fields editable
**Save**: saves changes
**Change Password**: updates password
**Logout**: ends session |

---

# 9. Required Fields

This application provides the 3 types of insurance which are listed below.

1. Life Insurance
2. Vehicle Insurance
3. Health Insurance 

### 9.1 Common Fields

| Section | Fields |
| --- | --- |
| Personal | Title, First name, Middle name, Last name, Father's/Spouse's name, Date of birth, Age, Gender, Marital status, Nationality, Residential status, Education |
| Contact | Mobile number, Email ID, Address, City, District, State, PIN code, Permanent address same as above |
| KYC | PAN number, Aadhaar number, Passport number, Voter ID, ID proof type, Address proof type, Photo, Signature, ID proof file, Address proof file |
| Occupation and income | Occupation type, Employer/Business name, Designation, Annual income, Source of income, Income proof type |
| Bank | Account holder name, Bank name, Branch, Account number, IFSC code, UPI ID, Cancelled cheque |
| Nominee | Nominee name, Relationship, Nominee DOB, Nominee gender, Nominee mobile, Nominee address, Share percentage, Appointee name, Appointee relationship |
| Policy | Plan name, Sum insured, Policy term, Premium payment frequency, Policy start date, Riders/add-ons, Existing policy with other insurer, Previous insurer, Previous policy number |
| Declaration | Truthfulness declaration, Terms and conditions, Data-sharing consent, e-sign, Date, Place |

### 9.2 Life insurance

| Section | Fields |
| --- | --- |
| Body details | Height, Weight, BMI |
| Lifestyle | Smoking, Alcohol, Tobacco chewing, Drug use, Foreign travel plans |
| Medical | Medical history, Medical details, Current medicines, Past surgeries, Family medical history, Pregnancy status (women only), Medical tests consent, Medical reports |
| Existing cover | Existing life cover (insurer and amount), Total existing cover |
| Financial | Net worth, ITR details (last 2 years), Income proof file |
| Plan options | Purpose of insurance, Premium payment term, Death benefit option, Maturity benefit option, Riders, Fund choice and risk appetite (ULIP only) |

### 9.3 Vehicle insurance

| Section | Fields |
| --- | --- |
| Owner | Owner type, Driving license number, DL expiry date, Driving experience |
| Vehicle identity | Vehicle type, Make, Model, Variant, Fuel type, Registration number, Registration date, RTO city, Manufacturing year, Engine number, Chassis number, Color |
| Vehicle specs | Cubic capacity, Seating capacity, Odometer reading, Vehicle use, CNG/LPG kit, Anti-theft device, Parking type, Hypothecation/financier, Vehicle IDV |
| Insurance history | Previous insurer, Previous policy number, Previous policy expiry, Claim in last year |
| Cover options | Policy type, Add-ons, Voluntary deductible, Owner-driver PA cover |
| Documents | RC copy, Driving license copy, Previous policy copy, Vehicle photos (front, back, left, right) |

### 9.4 Health insurance

| Section | Fields |
| --- | --- |
| Plan and members | Plan type, Number of members, Member name, Member relation, Member DOB, Member gender, Preferred city/hospital |
| Body details | Height, Weight, BMI, Blood group |
| Medical | Pre-existing diseases, Disease details, Current medicines, Past surgeries, Hospitalization in last 4 years, Family medical history, Pregnancy status (women only) |
| Lifestyle | Smoking, Alcohol, Tobacco chewing, Hazardous occupation or sports |
| History | Previous claims, Previous rejection or loading, Existing health cover, Waiting period waiver request |
| Consent and documents | Pre-policy medical check-up consent, Previous policy copy, Medical reports, Discharge summary |

### Application Form structure

1. **Common block:** personal details, contact, KYC, bank details, policy.
2. **Type-specific block:** show only the section for the selected policy type.
3. **Documents:** one upload list per type.
4. **Declaration and Draft Save:** consent, e-sign, mobile-based account check (set password or sign in), then save as Draft to pay from the Customer Dashboard.

---

# **10. Technology Stack**

PolicyKart – *Insured with Trust!* is developed using the **PERN Stack**, a full-stack web development technology stack comprising PostgreSQL, Express.js, React.js, and Node.js. It provides a structured architecture for developing a secure, scalable, and responsive insurance management platform.

The following technologies and tools are used in the development of the application:

### **10.1 Core Technology Stack**

| Technology | Description & Purpose |
| --- | --- |
| **React.js** | A JavaScript library used to develop the frontend interface, including Admin, Agent, and Customer dashboards. |
| **Node.js** | A JavaScript runtime environment used to execute server-side code and handle backend operations. |
| **Express.js** | A Node.js framework used to develop REST APIs, manage routes, handle requests, and implement business logic. |
| **PostgreSQL** | A relational database management system used to store and manage application data, including users, agents, customers, insurance companies, policies, and applications. |

### **10.2 Supporting Technologies & Tools**

| Technology / Tool | Purpose |
| --- | --- |
| JavaScript | Primary programming language for frontend and backend development. |
| Tailwind CSS | Used for responsive UI design and styling. |
| REST API | Enables communication between the frontend and backend. |
| JWT | Used for user authentication and session authorization. |
| bcrypt.js | Used for secure password hashing. |
| PostgreSQL Driver | Establishes database connectivity between Natode.js and PostgreSQL. |
| Postman | Used for API testing and validation. |
| Git & GitHub | Used for version control and source code management. |
| Visual Studio Code | Used as the primary development environment. |
| npm | Used for package and dependency management. |

### **10.3 Technology Stack Architecture**

The application follows a three-layer architecture:

1. **Presentation Layer:** React.js and Tailwind CSS provide the user interface and enable interaction between users and the application.
2. **Application Layer:** Node.js and Express.js handle API requests, authentication, authorization, validation, and business logic.
3. **Database Layer:** PostgreSQL stores, retrieves, and manages structured application data.

These layers work together to provide a centralized platform for insurance management, enabling administrators to manage agents, agents to manage customers and insurance policies, and customers to access their shared policy information.
