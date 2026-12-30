# ApplyTrack – Job Application Tracker

ApplyTrack is a full-stack job application management platform built with Next.js. It helps users organize their job applications, track recruitment progress, manage application records, and monitor their job search through an interactive dashboard.

## Features

- **Authentication:** User registration, login, logout, and protected routes.
- **Dashboard:** Overview of total applications, interviews, offers, and response rate.
- **Application Management:** Create, view, update, and delete job applications.
- **Application Tracking:** Track statuses such as Applied, Under Review, Interview, Offer, and Rejected.
- **Search and Filtering:** Find applications and filter them by status.
- **Sorting and Pagination:** Organize application records.
- **Application Details:** View job information, application dates, job links, and personal notes.
- **Profile Management:** Update account profile information.
- **Data Security:** Restrict application access to the authenticated owner.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive UI |
| MongoDB | Database |
| Mongoose | Database modeling and queries |
| Better Auth | Authentication |
| Recharts | Dashboard charts |
| Lucide React | Icons |

## Project Structure

```text
src/
├── app/
│   ├── (dashbord)/
│   │   ├── applications/
│   │   │   ├── [id]/
│   │   │   ├── actions.ts
│   │   │   ├── ApplicationsTable.tsx
│   │   │   ├── CreateApplicationForm.tsx
│   │   │   └── EditApplicationModal.tsx
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── StatusChart.tsx
│   │   ├── settings/
│   │   └── layout.tsx
│   ├── api/
│   │   └── auth/
│   ├── login/
│   ├── register/
│   └── models/
├── components/
│   └── ui/
└── lib/
    ├── application-service.ts
    ├── auth-client.ts
    ├── auth.ts
    ├── dashboard-service.ts
    ├── db.ts
    ├── get-session.ts
    └── mongodb.ts
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd applytrack
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

Configure the MongoDB connection string, Better Auth secret, and Better Auth application URL using the exact environment variable names required by the project configuration.

Never commit real credentials or secrets to GitHub.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Create a production build

```bash
npm run build
```

## Application Workflow

1. Register an account or log in.
2. Open the dashboard to view job search statistics.
3. Add new job applications.
4. Update application information and recruitment status.
5. Search, filter, sort, and manage application records.
6. View individual application details.
7. Manage your account through Settings.

## Security

- Authentication using Better Auth.
- Protected dashboard routes.
- Server-side form validation.
- User-specific application queries.
- Ownership checks for application updates and deletions.

## Future Improvements

- Email notifications for application updates.
- Interview scheduling and reminders.
- More detailed job search analytics.
- Additional dashboard customization.

## Author

<<<<<<< HEAD
Developed as a full-stack portfolio project to demonstrate modern web development using Next.js, TypeScript, MongoDB, and authentication.
=======
Developed as a full-stack portfolio project to demonstrate modern web development using Next.js, TypeScript, MongoDB, and authentication.
>>>>>>> 824e301 (Update README and project configuration)
