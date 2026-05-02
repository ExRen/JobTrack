# ApplyTrack 🚀

ApplyTrack is a modern, full-stack job application tracker designed to help job seekers organize, monitor, and analyze their job hunt process. Built with a responsive, user-friendly interface and robust features, ApplyTrack ensures you never lose track of an opportunity.

## ✨ Features

- **Dashboard Analytics**: Get a high-level overview of your job search with intuitive charts (Funnel, Donut, and Bar charts) tracking your success rate, response rate, and status distribution.
- **Application Management**: Easily add, edit, view, and delete job applications. Track company names, positions, applied dates, job types, locations, and salary ranges.
- **Job Taxonomy**: Categorize applications accurately using specific Job Types (e.g., Full-time, Internship, Freelance, Management Trainee).
- **Custom Sources**: Dynamically add and manage custom job sources (e.g., specific job boards, company websites, or networking events) directly from the settings page.
- **Status Timeline**: Keep a historical timeline of your application's progress (from "Applied" to "Interview" to "Accepted").
- **Responsive Design**: Enjoy a seamless experience across devices. Features a bottom tab bar for mobile users and a convenient Floating Action Button (FAB) for desktop users.
- **Light/Dark Mode**: Built-in theme toggling for comfortable viewing day or night.
- **Secure Authentication**: User authentication is handled securely, ensuring your data is private and accessible only to you.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database**: PostgreSQL (via [Neon DB](https://neon.tech/))
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **State/Data Fetching**: [TanStack Query](https://tanstack.com/query/latest) (React Query)
- **Validation**: [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/)
- **Charts**: [Recharts](https://recharts.org/)

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (version 18 or higher) and npm/yarn/pnpm installed.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd JobTrackerBims
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add the necessary environment variables for your Database URL and Authentication setup. *(Note: Never commit your `.env.local` file to version control)*.

4. Run database migrations / push schema:
   ```bash
   npx drizzle-kit push
   ```

5. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📄 License

This project is open-source and available for personal use and modification.
