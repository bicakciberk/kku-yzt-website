# KKUYZT — Artificial Intelligence Community

<p align="center">
  <strong>The digital home of Kırıkkale University's Artificial Intelligence Community.</strong>
  <br />
  Bringing students together through technology, innovation, and collaboration.
  <br /><br />
  <a href="https://kkuyzt.com">Website</a>
  &nbsp;·&nbsp;
  <a href="https://www.instagram.com/kku_yzt/">Instagram</a>
</p>

---

## Overview

KKUYZT (Kırıkkale Üniversitesi Yapay Zeka Topluluğu) is the official digital platform of the Artificial Intelligence Community at Kırıkkale University, Türkiye.

The platform was developed to create a central digital space for students interested in artificial intelligence, software development, emerging technologies, and innovation.

It brings together community information, events, team members, educational resources, interactive experiences, and membership opportunities through a unified web application.

The project also includes an authenticated administration dashboard and database-backed content management capabilities, allowing authorized community administrators to maintain and update platform content.

## Contributors

We appreciate everyone who has contributed to the development of the KKUYZT website.

<a href="https://github.com/Sukun088">
  <img src="https://github.com/Sukun088.png" width="80" alt="Sukun088"/>
</a>
<a href="https://github.com/Adhithyan411">
  <img src="https://github.com/Adhithyan411.png" width="80" alt="Adhithyan411"/>
</a>

**[Sukun088](https://github.com/Sukun088)** · **[Adhithyan411](https://github.com/Adhithyan411)**

Thank you for helping us improve the accessibility of our website!

---

Want to contribute? Check out our [Contributing Guidelines](CONTRIBUTING.md).

## Screenshots

### Homepage

<img width="100%" alt="KKUYZT Homepage" src="https://github.com/user-attachments/assets/855c5fd3-21e4-470c-a3c8-c6e1c481f42e" />

### Events

<img width="100%" alt="Events Page" src="https://github.com/user-attachments/assets/292eec76-aa06-4bf1-a25f-8309116bcd52" />

### Our Team

<img width="100%" alt="Team Page" src="https://github.com/user-attachments/assets/54ae63ff-315e-421c-a95f-78c94c749573" />

### Administration Dashboard

<img width="100%" alt="Administration Dashboard" src="https://github.com/user-attachments/assets/30f4471f-0d49-41c4-b67f-23c7c3d78073" />

### Mobile Experience

<p align="center">
  <img width="280" alt="KKUYZT Mobile Experience" src="https://github.com/user-attachments/assets/c296f354-6910-482c-92b3-24ff6428bf40" />
</p>

## Key Features

### Community Platform
- Community introduction, mission, and activities.
- Dedicated pages for team members and departments.
- Event listings and community announcements.
- Membership and contact forms.
- Partnership and member-benefit information.

### Content Management
- Authenticated administration dashboard.
- Database-backed event and team management.
- Social media content management.
- Editable homepage and website content.
- FAQ, timeline, and community information management.
- Partner and membership-related management features.

### Interactive Experiences
- Daily coding challenge and Code Breaker game.
- Daily knowledge and question features.
- Interactive learning roadmaps.
- Educational resources and digital toolkit.
- Community quizzes and interactive content.
- YZT Terminal with command palette navigation.
- YZT Manifesto and additional community experiences.

### User Experience
- Responsive desktop and mobile layouts.
- Consistent design system and reusable components.
- Dark mode.
- Accessible navigation and interactive elements.
- Subtle animations and page transitions.
- Custom 404 page and page metadata.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| TypeScript | Static typing |
| TanStack Start | Full-stack React framework |
| TanStack Router | File-based routing |
| Vite 8 | Development and build tooling |
| Tailwind CSS 4 | Utility-first styling |
| Supabase | Backend services and database integration |
| PostgreSQL | Relational database |
| Drizzle ORM | Database ORM and schema tooling |
| TanStack Query | Server-state management |
| React Hook Form | Form management |
| Zod | Schema validation |
| Vitest | Testing tooling |
| ESLint | Code quality |
| Prettier | Code formatting |
| Bun | Package management and scripts |

## Project Structure

```text
kku-yzt-website/
├── .lovable/             # Lovable project configuration
├── drizzle/              # Database-related files
├── public/               # Static assets
├── src/                  # Application source code
├── supabase/             # Supabase configuration
│
├── AGENTS.md             # Development guidelines
├── DESIGN.md             # Design system documentation
├── drizzle.config.ts     # Drizzle configuration
├── package.json          # Dependencies and scripts
├── roadmap.md            # Development roadmap
├── vite.config.ts        # Vite configuration
└── vitest.config.ts      # Vitest configuration
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/)
- A [Supabase](https://supabase.com/) project with the required configuration.

### 1. Clone the repository

```bash
git clone https://github.com/bicakciberk/kku-yzt-website.git

cd kku-yzt-website
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
SUPABASE_PROJECT_ID=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_URL=

VITE_SUPABASE_PROJECT_ID=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_URL=
```

Fill in the values using your Supabase project configuration.

**Security:** Never commit your `.env` file. Do not expose secret keys, service-role credentials, database passwords, or other privileged credentials. Only publishable keys intended for browser use should be exposed through `VITE_` variables.

### 4. Start the development server

```bash
bun run dev
```

The application will be available at the local development URL printed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Build the production application |
| `bun run build:dev` | Create a development-mode build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Run ESLint |
| `bun run format` | Format the codebase with Prettier |

## Design System

The project follows a consistent design system documented in [`DESIGN.md`](./DESIGN.md).

Its design approach focuses on:

- Clear visual hierarchy and readable typography.
- Consistent spacing, colors, and component styles.
- Responsive layouts across different screen sizes.
- Reusable interface components.
- Purposeful interactions and subtle motion.
- A clean, content-focused visual experience.

## Development & Roadmap

The project is developed through a GitHub-integrated workflow with [Lovable](https://lovable.dev/), keeping the development environment and repository synchronized.

The repository contains the source code, configuration, design documentation, and development history.

For implementation progress and planned improvements, see [`roadmap.md`](./roadmap.md).

Development guidelines are available in [`AGENTS.md`](./AGENTS.md).

## Contributing

We welcome contributions from developers around the world!

Whether you're a student, developer, designer, or open-source enthusiast,
you can help improve KKUYZT.

- Read our [Contributing Guide](CONTRIBUTING.md).
- Explore [Good First Issues](https://github.com/bicakciberk/kku-yzt-website/labels/good%20first%20issue).
- Browse [Open Issues](https://github.com/bicakciberk/kku-yzt-website/issues).
- Submit improvements through Pull Requests.

Every contribution matters.

**Built by students, for students.**

## Acknowledgements

Developed for the Kırıkkale University Artificial Intelligence Community.

A student-driven project built to make technology, learning, and collaboration more accessible within the university community.

---

<p align="center">
  <strong>KKUYZT</strong>
  <br />
  Built by students, for students.
  <br /><br />
  <a href="https://kkuyzt.com">kkuyzt.com</a>
</p>
