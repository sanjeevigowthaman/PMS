# 📊 Enterprise Project Management System (PMS)

A comprehensive full-stack enterprise web application designed to track ongoing company projects, automate task delegation, manage cross-functional team roles, handle client invoicing, and provide real-time project analytics.

> **Background:** Developed as an internal project management tool to streamline company project lifecycles, monitor progress metrics, and secure access across multi-tier team roles.

---

## ✨ Key Features

### 🔐 Authentication & Role-Based Access Control (RBAC)
* **Secure Auth:** JWT-based stateless authentication with hashed passwords using `bcrypt`.
* **Restricted Access:** Public registration disabled; accounts provisioned by administrators.
* **Hierarchical Roles:** Granular permissions across **Super Admin**, **Project Head**, **Project Lead**, and **Team Member** tiers.

### 📁 Project & Client Lifecycle Management
* **Project Tracking:** Create and configure projects with priority levels, deadlines, budget allocations, and real-time completion tracking.
* **Client Profiles:** Maintain centralized records for client contacts, addresses, GST numbers, and associated project histories.
* **Team Allocation:** Dynamically assign team roles (Developer, Designer, QA Engineer, Project Lead).

### ✅ Task Execution & Document Management
* **Task Pipelines:** Assign tasks, monitor status transitions, set milestones, and update percentage progress.
* **Asset & File Versioning:** Role-gated document upload, download, and version tracking mapped to projects, tasks, or clients.

### 💰 Financials & Audit Logs
* **Cost & Invoice Tracking:** Track project expenses, maintain billing records, and generate invoices.
* **Analytics Dashboard:** Centralized view of project health, burn rates, and deliverable timelines.
* **Audit Trail:** Activity logs capturing critical administrative and operational actions.

---

## 🛠️ Tech Stack

* **Frontend:** React, Vite, Modern CSS / Tailwind CSS, Axios
* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **Security & Auth:** JSON Web Tokens (JWT), bcrypt

---

## 🔄 System Workflow

```text
[Super Admin] ──> Provisions Users & Client Records
       │
       ├──> Creates Project & Allocates Budget
       │
       ├──> Assigns Project Leads & Cross-Functional Teams
       │
       └──> Teams Execute Tasks & Upload Deliverables
                     │
                     ▼
           Financials & Invoicing
                     │
                     ▼
      Real-Time Dashboard & Audit Reports
