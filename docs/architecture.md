┌─────────────────────────────────────────────────────────────┐
│                    BACKEND TECHNOLOGY STACK                 │
├─────────────────────────────────────────────────────────────┤

Runtime & Framework:
├─ Node.js 18+ (LTS)
├─ Express.js 4.x (Lightweight, flexible)
├─ TypeScript (Type safety, maintainability)
└─ ES6+ with modern async/await patterns

Database Layer:
├─ MySQL 8.0+ (Primary relational database)
├─ Redis 7.x (Caching, session management)
└─ Elasticsearch 8.x (Full-text search, analytics)

Authentication & Security:
├─ JWT (RS256 asymmetric signing)
├─ bcryptjs (Password hashing)
├─ passport.js (Multi-strategy authentication)
└─ helmet.js (HTTP security headers)

File Management:
├─ Multer (Middleware for file uploads)
├─ AWS S3 or MinIO (Cloud file storage)
├─ Sharp (Image optimization & compression)
└─ Archiver (ZIP/Archive generation for exports)

API & Documentation:
├─ Express-async-errors (Error handling)
├─ joi (Data validation)
├─ Swagger/OpenAPI (API documentation)
└─ Axios (HTTP client for third-party APIs)

Logging & Monitoring:
├─ Winston (Structured logging)
├─ Morgan (HTTP request logging)
├─ ELK Stack (Elasticsearch, Logstash, Kibana)
└─ Sentry (Error tracking)

Task Queue & Background Jobs:
├─ BullMQ (Redis-based job queue)
└─ node-cron (Scheduled tasks)

Testing:
├─ Jest (Unit & integration tests)
├─ Supertest (HTTP assertion library)
└─ sinon (Spies, stubs, mocks)

Additional Utilities:
├─ dotenv (Environment configuration)
├─ cors (Cross-origin resource sharing)
├─ compression (Response compression)
├─ express-rate-limit (Rate limiting)
└─ uuid (Unique identifier generation)

└─ Node 18+ | Express 4.x | MySQL 8.0 | Redis 7.x | TypeScript 

┌─────────────────────────────────────────────────────────────┐
│                   FRONTEND TECHNOLOGY STACK                 │
├─────────────────────────────────────────────────────────────┤

Core Framework:
├─ React 18.x (Latest features, concurrent rendering)
├─ TypeScript (Type safety)
├─ Vite (Fast build tool, instant HMR)
└─ SWC (Ultra-fast JavaScript compiler)

State Management:
├─ Redux Toolkit (Predictable state management)
├─ RTK Query (Data fetching & caching)
└─ Context API (For global UI state)

Styling & UI:
├─ Tailwind CSS 3.x (Utility-first CSS)
├─ Bootstrap 5.x (Pre-built components)
├─ CSS Modules (Component-scoped styles)
└─ PostCSS (CSS transformations)

Visualization & Charts:
├─ Apache ECharts (Interactive charts)
├─ React-ECharts (React wrapper for ECharts)
└─ Chart.js (Alternative lightweight option)

Dashboard & Widgets:
├─ GridStack.js (Draggable dashboard widgets)
├─ React-GridStack (React integration)
└─ React-Beautiful-DnD (Drag & drop)

Forms & Validation:
├─ React Hook Form (Lightweight form management)
├─ Zod (TypeScript-first schema validation)
└─ React-Select (Multi-select dropdowns)

HTTP Client:
├─ Axios (Promise-based HTTP client)
├─ Interceptors (Request/response handling)
└─ Error handling middleware

Routing:
├─ React Router 6.x (Client-side routing)
├─ Protected routes (Role-based access)
└─ Lazy loading (Code splitting)

UI Components:
├─ Material-UI 5.x (Professional component library)
├─ React Icons (Icon library)
└─ React Toastify (Notifications)

Tables & Data:
├─ React-Table (Headless table library)
├─ Tanstack Query (Server-state management)
└─ Pagination & sorting utilities

File Handling:
├─ React-Dropzone (Drag-drop file upload)
├─ FileSaver.js (Download files)
└─ XLSX (Excel generation)

Date & Time:
├─ date-fns (Date utilities)
└─ React-DatePicker (Date picker component)

Development Tools:
├─ ESLint (Code linting)
├─ Prettier (Code formatting)
├─ Husky (Git hooks)
└─ Storybook (Component library)

Testing:
├─ Vitest (Unit tests)
├─ Testing Library (Component testing)
└─ Cypress (E2E testing)

Performance:
├─ React.memo (Prevent unnecessary re-renders)
├─ useMemo & useCallback (Optimization)
└─ Code splitting (Lazy loading)

Authentication:
├─ JWT token management
├─ Local storage (with encryption)
└─ Auto token refresh

└─ React 18 | TypeScript | Vite | Tailwind CSS | ECharts

┌─────────────────────────────────────────────────────────────┐
│           INFRASTRUCTURE & DEVOPS TECHNOLOGY STACK          │
├─────────────────────────────────────────────────────────────┤

Containerization:
├─ Docker (Container runtime)
├─ Docker Compose (Multi-container orchestration)
└─ DockerHub (Image registry)

Orchestration (If scaling to multiple servers):
├─ Kubernetes (Container orchestration) - Optional
├─ AWS ECS (Elastic Container Service)
└─ Docker Swarm (Simpler alternative)

Cloud Platform:
├─ AWS (Recommended for enterprise)
│  ├─ EC2 (Compute instances)
│  ├─ RDS (Managed MySQL)
│  ├─ ElastiCache (Managed Redis)
│  ├─ S3 (File storage)
│  └─ Lambda (Serverless functions)
├─ Google Cloud Platform
├─ Microsoft Azure
└─ DigitalOcean (Cost-effective alternative)

Web Server & Reverse Proxy:
├─ Nginx (High-performance reverse proxy)
├─ Apache (Alternative)
└─ PM2 (Node.js process manager)

CI/CD Pipeline:
├─ GitHub Actions (If using GitHub)
├─ GitLab CI (If using GitLab)
├─ Jenkins (Self-hosted option)
└─ CircleCI (Cloud-based CI/CD)

Monitoring & Logging:
├─ Prometheus (Metrics collection)
├─ Grafana (Metrics visualization)
├─ ELK Stack (Elasticsearch, Logstash, Kibana)
├─ New Relic (APM - Application Performance Monitoring)
└─ Datadog (Alternative APM)

Alerting:
├─ PagerDuty (Incident management)
├─ Slack integration (Notifications)
└─ Email alerts

Version Control:
├─ GitHub (Most popular)
├─ GitLab (Feature-rich alternative)
└─ Bitbucket (Atlassian integration)

SSL/TLS & Security:
├─ Let's Encrypt (Free SSL certificates)
├─ AWS Certificate Manager
└─ HashiCorp Vault (Secrets management)

Load Balancing:
├─ AWS Application Load Balancer
├─ Nginx load balancing
└─ HAProxy

CDN (For static assets):
├─ CloudFront (AWS)
├─ Cloudflare
└─ Akamai

└─ Docker | Kubernetes | AWS | GitHub Actions | Nginx

┌────────────────────────────────────────────────────────────────┐
│                        REQUEST FLOW                            │
├────────────────────────────────────────────────────────────────┤

┌──────────────────────────────────────────────┐
│        CLIENT (Browser/Mobile App)           │
│  Sends HTTP Request with JWT Token           │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│     API GATEWAY / REVERSE PROXY (Nginx)      │
│  ├─ Rate Limiting                            │
│  ├─ SSL/TLS Termination                      │
│  ├─ Request Routing                          │
│  └─ Load Balancing                           │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│      MIDDLEWARE CHAIN (Express)              │
│  ├─ CORS Handling                            │
│  ├─ Request Logging (Morgan)                 │
│  ├─ Body Parsing (JSON/FormData)             │
│  ├─ Error Handling                           │
│  └─ Request Tracing                          │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│   AUTHENTICATION MIDDLEWARE                  │
│  ├─ JWT Token Verification (RS256)           │
│  ├─ User Identification                      │
│  └─ Payload Extraction                       │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│   AUTHORIZATION MIDDLEWARE (RBAC)           │
│  ├─ Role Verification                        │
│  ├─ Permission Checking                      │
│  └─ Resource Access Control                  │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│         ROUTE HANDLER (Controller)           │
│  ├─ Input Validation (Joi/Zod)              │
│  ├─ Request Processing                       │
│  └─ Response Formatting                      │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│    APPLICATION SERVICE LAYER                 │
│  ├─ Business Logic                           │
│  ├─ Use Case Orchestration                   │
│  ├─ Data Transformation                      │
│  └─ External Service Calls                   │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│      DATA ACCESS LAYER (Repository)         │
│  ├─ Database Queries                         │
│  ├─ Transaction Management                   │
│  ├─ Caching Layer (Redis)                    │
│  └─ Query Optimization                       │
└──────────────┬───────────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────────┐
│    DATABASE LAYER (MySQL + Redis)            │
│  ├─ Data Persistence                         │
│  ├─ Session Storage                          │
│  ├─ Cache Storage                            │
│  └─ Transaction Support                      │
└──────────────────────────────────────────────┘

               RESPONSE FLOW (Same layers in reverse)

┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE LAYER                      │
│                  (React Components)                          │
└────────────────┬────────────────────────────────────────────┘
                 │
         ┌───────┴────────┐
         │                │
         ↓                ↓
    ┌─────────────┐  ┌──────────────┐
    │ Page Layer  │  │ Component    │
    │ (Layouts)   │  │ Layer        │
    └──────┬──────┘  └──────┬───────┘
           │                │
           └────────┬───────┘
                    ↓
    ┌──────────────────────────────────┐
    │  REDUX STATE MANAGEMENT          │
    │  (Redux Toolkit + RTK Query)      │
    │  ├─ Global State                  │
    │  ├─ Cache Management              │
    │  └─ Async Thunks                  │
    └────────────┬─────────────────────┘
                 │
         ┌───────┴─────────┐
         │                 │
         ↓                 ↓
    ┌──────────────┐  ┌──────────────┐
    │ API Service  │  │ Local State  │
    │ (Axios)      │  │ (useReducer) │
    └──────┬───────┘  └──────────────┘
           │
           ↓
    ┌──────────────────────────────────┐
    │  HTTP CLIENT (Axios)             │
    │  ├─ Request Interceptors          │
    │  │  ├─ Add JWT Token              │
    │  │  ├─ Add Request ID             │
    │  │  └─ Add Timestamps             │
    │  ├─ Response Interceptors         │
    │  │  ├─ Handle 401 (Token expired) │
    │  │  ├─ Refresh token logic        │
    │  │  └─ Error mapping              │
    │  └─ Error Handling                │
    └────────────┬─────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
        ↓                 ↓
    ┌─────────────┐  ┌──────────────┐
    │ BACKEND API │  │ Local Storage│
    │ (Node.js)   │  │ (JWT Token)  │
    └─────────────┘  └──────────────┘

src/
├── components/
│   ├── common/                 (Reusable components)
│   │   ├── Header.jsx          (Top navigation bar)
│   │   ├── Sidebar.jsx         (Left sidebar navigation)
│   │   ├── Layout.jsx          (Main layout wrapper)
│   │   ├── ProtectedRoute.jsx  (Route guard)
│   │   ├── ErrorBoundary.jsx   (Error catching)
│   │   └── LoadingSpinner.jsx  (Loading indicator)
│   │
│   ├── shared/                 (Shared UI components)
│   │   ├── Button.jsx          (Custom button)
│   │   ├── Input.jsx           (Form input)
│   │   ├── Select.jsx          (Dropdown)
│   │   ├── Table.jsx           (Data table)
│   │   ├── Modal.jsx           (Modal dialog)
│   │   ├── Card.jsx            (Card container)
│   │   ├── Badge.jsx           (Status badge)
│   │   ├── Alert.jsx           (Alert message)
│   │   └── Pagination.jsx      (Pagination)
│   │
│   ├── forms/                  (Form components)
│   │   ├── ProjectForm.jsx
│   │   ├── TaskForm.jsx
│   │   ├── InvoiceForm.jsx
│   │   ├── ClientForm.jsx
│   │   └── CostForm.jsx
│   │
│   ├── dashboard/              (Dashboard widgets)
│   │   ├── StatsCard.jsx
│   │   ├── RevenueChart.jsx
│   │   ├── BudgetChart.jsx
│   │   ├── TaskChart.jsx
│   │   ├── RecentActivity.jsx
│   │   └── TeamPerformance.jsx
│   │
│   ├── projects/               (Project-specific)
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectList.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── ProjectTeam.jsx
│   │   └── ProjectBudget.jsx
│   │
│   ├── tasks/                  (Task-specific)
│   │   ├── TaskCard.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskDetail.jsx
│   │   └── TaskComments.jsx
│   │
│   ├── invoices/               (Invoice-specific)
│   │   ├── InvoiceCard.jsx
│   │   ├── InvoiceList.jsx
│   │   ├── InvoiceDetail.jsx
│   │   └── InvoicePDF.jsx
│   │
│   ├── reports/                (Report components)
│   │   ├── ReportBuilder.jsx
│   │   ├── ReportTable.jsx
│   │   └── ExportOptions.jsx
│   │
│   └── admin/                  (Admin-only)
│       ├── UserList.jsx
│       ├── UserForm.jsx
│       ├── AuditLogs.jsx
│       └── Settings.jsx
│
├── pages/                      (Page components - routes)
│   ├── Dashboard.jsx
│   ├── Projects/
│   │   ├── ProjectsPage.jsx
│   │   ├── CreateProjectPage.jsx
│   │   └── ProjectDetailPage.jsx
│   ├── Tasks/
│   │   ├── TasksPage.jsx
│   │   └── TaskDetailPage.jsx
│   ├── Invoices/
│   │   ├── InvoicesPage.jsx
│   │   └── CreateInvoicePage.jsx
│   ├── Reports/
│   │   ├── ReportsPage.jsx
│   │   └── ReportDetailPage.jsx
│   ├── Admin/
│   │   ├── UsersPage.jsx
│   │   ├── AuditLogsPage.jsx
│   │   └── SettingsPage.jsx
│   ├── Auth/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── ForgotPasswordPage.jsx
│   └── NotFoundPage.jsx
│
├── hooks/                      (Custom React hooks)
│   ├── useAuth.js              (Authentication hook)
│   ├── useApi.js               (API call hook)
│   ├── usePermission.js        (Permission checking)
│   ├── useForm.js              (Form handling)
│   ├── usePagination.js        (Pagination logic)
│   ├── useModal.js             (Modal state)
│   ├── useNotification.js      (Toast notifications)
│   └── useDebounce.js          (Debounce utility)
│
├── services/                   (API services)
│   ├── api/                    (API client setup)
│   │   ├── apiClient.js        (Axios instance)
│   │   ├── interceptors.js     (Request/response)
│   │   └── config.js           (API configuration)
│   │
│   ├── authService.js          (Auth API calls)
│   ├── projectService.js       (Project API calls)
│   ├── taskService.js          (Task API calls)
│   ├── invoiceService.js       (Invoice API calls)
│   ├── costService.js          (Cost API calls)
│   ├── reportService.js        (Report API calls)
│   ├── fileService.js          (File API calls)
│   ├── userService.js          (User API calls)
│   └── dashboardService.js     (Dashboard API calls)
│
├── store/                      (Redux store)
│   ├── store.js                (Store configuration)
│   ├── slices/                 (Redux slices)
│   │   ├── authSlice.js        (Auth state)
│   │   ├── projectSlice.js     (Projects state)
│   │   ├── taskSlice.js        (Tasks state)
│   │   ├── invoiceSlice.js     (Invoices state)
│   │   ├── userSlice.js        (Users state)
│   │   ├── uiSlice.js          (UI state - modals, loading)
│   │   └── notificationSlice.js (Notifications)
│   │
│   └── thunks/                 (Async actions)
│       ├── authThunks.js
│       ├── projectThunks.js
│       ├── taskThunks.js
│       └── invoiceThunks.js
│
├── utils/                      (Utility functions)
│   ├── formatters.js           (Date, currency formatting)
│   ├── validators.js           (Form validation)
│   ├── constants.js            (Constants & enums)
│   ├── permissions.js          (Permission matrices)
│   ├── storage.js              (LocalStorage helpers)
│   ├── errors.js               (Error handling)
│   └── helpers.js              (General helpers)
│
├── styles/                     (Global styles)
│   ├── index.css               (Main stylesheet)
│   ├── variables.css           (CSS variables)
│   ├── globals.css             (Global resets)
│   ├── themes/                 (Theme files)
│   │   ├── light.css
│   │   └─ dark.css
│   └── components/             (Component-specific)
│       ├── buttons.css
│       ├── forms.css
│       └── tables.css
│
├── assets/                     (Static assets)
│   ├── images/
│   ├── icons/
│   ├── logos/
│   └── fonts/
│
├── config/                     (Configuration)
│   ├── apiConfig.js            (API configuration)
│   ├── appConfig.js            (App settings)
│   └── featureFlags.js         (Feature toggles)
│
├── App.jsx                     (Root component)
├── main.jsx                    (Entry point)
├── index.css                   (Root styles)
└── constants.js                (Global constants)

┌──────────────────────────────────────────────────────────────┐
│                    DATABASE TABLES (MySQL 8.0)               │
└──────────────────────────────────────────────────────────────┘

1. USERS & AUTHENTICATION
   └─ users
      ├─ id (UUID, PK)
      ├─ email (UNIQUE)
      ├─ password_hash
      ├─ first_name
      ├─ last_name
      ├─ phone
      ├─ role (ENUM: super_admin, project_head, project_lead, team_member)
      ├─ status (ENUM: active, inactive, suspended)
      ├─ profile_image_url
      ├─ created_at
      ├─ updated_at
      └─ deleted_at (Soft delete)

2. CLIENTS
   └─ clients
      ├─ id (UUID, PK)
      ├─ company_name
      ├─ contact_person
      ├─ email
      ├─ phone
      ├─ address (JSON: street, city, state, zip)
      ├─ billing_address (JSON)
      ├─ tax_id
      ├─ gst_number
      ├─ status (ENUM: active, inactive, archived)
      ├─ notes (TEXT)
      ├─ created_by (FK → users)
      ├─ created_at
      ├─ updated_at
      └─ deleted_at

3. PROJECTS
   └─ projects
      ├─ id (UUID, PK)
      ├─ client_id (FK → clients)
      ├─ project_name
      ├─ description (TEXT)
      ├─ project_code (UNIQUE)
      ├─ project_head_id (FK → users)
      ├─ project_lead_id (FK → users)
      ├─ start_date
      ├─ end_date
      ├─ actual_end_date
      ├─ status (ENUM: planning, active, paused, completed, cancelled)
      ├─ priority (ENUM: low, medium, high, critical)
      ├─ estimated_budget (DECIMAL(15,2))
      ├─ actual_cost (DECIMAL(15,2))
      ├─ completion_percentage (INT: 0-100)
      ├─ settings (JSON)
      ├─ created_by (FK → users)
      ├─ created_at
      ├─ updated_at
      └─ deleted_at

4. PROJECT TEAM MEMBERS
   └─ project_team_members
      ├─ id (UUID, PK)
      ├─ project_id (FK → projects)
      ├─ user_id (FK → users)
      ├─ role (ENUM: project_head, project_lead, team_member)
      ├─ hourly_rate (DECIMAL(10,2))
      ├─ allocation_percentage (INT)
      ├─ joined_date
      ├─ left_date
      └─ UNIQUE(project_id, user_id)

5. TASKS
   └─ tasks
      ├─ id (UUID, PK)
      ├─ project_id (FK → projects)
      ├─ task_name
      ├─ description (TEXT)
      ├─ parent_task_id (FK → tasks, nullable)
      ├─ assigned_to_id (FK → users)
      ├─ reviewer_id (FK → users, nullable)
      ├─ start_date
      ├─ due_date
      ├─ estimated_hours (DECIMAL(10,2))
      ├─ actual_hours (DECIMAL(10,2))
      ├─ status (ENUM: todo, in_progress, in_review, completed, blocked)
      ├─ priority (ENUM: low, medium, high, critical)
      ├─ progress_percentage (INT: 0-100)
      ├─ created_by (FK → users)
      ├─ created_at
      ├─ updated_at
      └─ deleted_at

6. TASK COMMENTS
   └─ task_comments
      ├─ id (UUID, PK)
      ├─ task_id (FK → tasks)
      ├─ user_id (FK → users)
      ├─ comment (TEXT)
      ├─ created_at
      ├─ updated_at
      └─ updated_by (FK → users)

7. FILES
   └─ files
      ├─ id (UUID, PK)
      ├─ project_id (FK → projects, nullable)
      ├─ task_id (FK → tasks, nullable)
      ├─ original_filename
      ├─ stored_filename
      ├─ file_path
      ├─ file_size (BIGINT)
      ├─ file_type (VARCHAR)
      ├─ mime_type
      ├─ upload_category (ENUM: document, image, specification, report)
      ├─ is_public (BOOLEAN)
      ├─ access_level (ENUM: public, restricted, private)
      ├─ allowed_roles (JSON: array of roles)
      ├─ uploaded_by (FK → users)
      ├─ created_at
      ├─ deleted_at
      └─ UNIQUE(file_path)

8. FILE VERSIONS
   └─ file_versions
      ├─ id (UUID, PK)
      ├─ file_id (FK → files)
      ├─ version_number (INT)
      ├─ file_path
      ├─ changed_by (FK → users)
      ├─ change_notes
      ├─ changed_at
      └─ FK(file_id)

9. COSTS
   └─ costs
      ├─ id (UUID, PK)
      ├─ project_id (FK → projects)
      ├─ cost_type (ENUM: labor, material, service, third_party, overhead, misc)
      ├─ amount (DECIMAL(15,2))
      ├─ description
      ├─ task_id (FK → tasks, nullable)
      ├─ user_id (FK → users, nullable)
      ├─ hours_worked (DECIMAL(10,2), nullable)
      ├─ hourly_rate (DECIMAL(10,2), nullable)
      ├─ cost_date
      ├─ status (ENUM: pending, approved, invoiced, paid)
      ├─ created_by (FK → users)
      ├─ created_at
      ├─ approved_by (FK → users, nullable)
      ├─ approved_at (nullable)
      └─ deleted_at

10. BUDGET ALLOCATIONS
    └─ budget_allocations
       ├─ id (UUID, PK)
       ├─ project_id (FK → projects)
       ├─ category (VARCHAR)
       ├─ allocated_amount (DECIMAL(15,2))
       ├─ spent_amount (DECIMAL(15,2))
       └─ created_at

11. INVOICES
    └─ invoices
       ├─ id (UUID, PK)
       ├─ project_id (FK → projects)
       ├─ client_id (FK → clients)
       ├─ invoice_number (UNIQUE)
       ├─ invoice_date
       ├─ due_date
       ├─ subtotal (DECIMAL(15,2))
       ├─ tax_amount (DECIMAL(15,2))
       ├─ tax_rate (DECIMAL(5,2))
       ├─ total_amount (DECIMAL(15,2))
       ├─ status (ENUM: draft, sent, viewed, paid, overdue, cancelled)
       ├─ payment_status (ENUM: unpaid, partially_paid, paid)
       ├─ payment_date (nullable)
       ├─ payment_method (VARCHAR, nullable)
       ├─ notes (TEXT)
       ├─ terms (TEXT)
       ├─ created_by (FK → users)
       ├─ created_at
       ├─ updated_at
       └─ deleted_at

12. INVOICE ITEMS
    └─ invoice_items
       ├─ id (UUID, PK)
       ├─ invoice_id (FK → invoices)
       ├─ description
       ├─ quantity (DECIMAL(10,2))
       ├─ unit_price (DECIMAL(15,2))
       ├─ amount (DECIMAL(15,2))
       └─ created_at

13. INVOICE PAYMENTS
    └─ invoice_payments
       ├─ id (UUID, PK)
       ├─ invoice_id (FK → invoices)
       ├─ payment_amount (DECIMAL(15,2))
       ├─ payment_date
       ├─ payment_method (VARCHAR)
       ├─ reference_number
       ├─ notes
       ├─ recorded_by (FK → users)
       ├─ recorded_at
       └─ UNIQUE(invoice_id, reference_number)

14. PROJECT COMPLETION
    └─ project_completions
       ├─ id (UUID, PK)
       ├─ project_id (FK → projects, UNIQUE)
       ├─ completion_date
       ├─ completion_status (ENUM: success, partial, failed, on_hold)
       ├─ final_notes (TEXT)
       ├─ final_cost (DECIMAL(15,2))
       ├─ budget_variance (DECIMAL(15,2))
       ├─ completion_percentage (INT)
       ├─ signed_off_by (FK → users)
       ├─ signed_off_at
       ├─ client_approval (BOOLEAN)
       ├─ client_approval_by (VARCHAR)
       ├─ client_feedback (TEXT)
       ├─ team_feedback (TEXT)
       ├─ lessons_learned (TEXT)
       ├─ created_by (FK → users)
       ├─ created_at
       └─ updated_at

15. ACTIVITY LOGS (AUDIT TRAIL)
    └─ activity_logs
       ├─ id (BIGINT, PK, AUTO_INCREMENT)
       ├─ user_id (FK → users)
       ├─ entity_type (VARCHAR: projects, tasks, invoices, etc)
       ├─ entity_id (UUID)
       ├─ action (ENUM: create, read, update, delete, approve, export, login, logout)
       ├─ old_values (JSON)
       ├─ new_values (JSON)
       ├─ ip_address (VARCHAR)
       ├─ user_agent (TEXT)
       ├─ request_id (VARCHAR, for tracing)
       ├─ created_at (with INDEX)
       └─ COMPOSITE INDEX(entity_type, entity_id, created_at)

16. NOTIFICATIONS
    └─ notifications
       ├─ id (UUID, PK)
       ├─ user_id (FK → users)
       ├─ title
       ├─ message (TEXT)
       ├─ notification_type (ENUM: task_assigned, invoice_generated, budget_alert, etc)
       ├─ entity_type (VARCHAR)
       ├─ entity_id (UUID)
       ├─ is_read (BOOLEAN)
       ├─ read_at (nullable)
       ├─ created_at
       └─ INDEX(user_id, is_read)

17. TIMESHEET ENTRIES
    └─ timesheet_entries
       ├─ id (UUID, PK)
       ├─ project_id (FK → projects)
       ├─ task_id (FK → tasks, nullable)
       ├─ user_id (FK → users)
       ├─ work_date
       ├─ hours_worked (DECIMAL(10,2))
       ├─ description (TEXT)
       ├─ status (ENUM: draft, submitted, approved, rejected)
       ├─ submitted_at
       ├─ approved_by (FK → users)
       ├─ approved_at
       ├─ created_at
       └─ UNIQUE(project_id, user_id, work_date, task_id)

