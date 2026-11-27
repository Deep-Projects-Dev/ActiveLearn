# ActiveLearn

**Wonder · Explore · Create**

ActiveLearn is an educational platform built around a simple idea: quality education should be accessible to everyone, and learning should never be confined to the boundaries of a syllabus.

It aims to bring students, educators, experts, and researchers together in an environment where knowledge can be explored, shared, developed, and published.

Rather than treating education as the memorisation of information, ActiveLearn seeks to make learning an experience of genuine understanding, curiosity, and independent thought.

---

## Our Mission

To make high-quality education freely accessible across subjects, disciplines, and curricula.

We believe that difficult ideas should be made easier to understand, not stripped of the intellectual depth that makes them worth understanding.

Education should encourage people to ask questions, challenge assumptions, experiment, and explore ideas beyond what they are formally required to learn.

## Three Pillars

### Learn

A place for students and curious minds to explore knowledge.

- Understand concepts rather than merely memorising them.
- Explore subjects across different disciplines.
- Discover connections between seemingly unrelated ideas.
- Learn beyond prescribed curricula.
- Access educational material without unnecessary barriers.

### Teach

A space for educators, professionals, and subject experts to contribute their knowledge.

- Create and share educational resources.
- Explain complex concepts in accessible language.
- Contribute to a shared body of educational knowledge.
- Help learners develop a deeper understanding of their subjects.

### Publish

A platform for researchers and independent thinkers to share their work.

- Publish original research and discoveries.
- Share ideas and findings.
- Make knowledge more accessible.
- Encourage collaboration and intellectual exploration.

*Teach and Publish are part of the platform's broader vision and are planned areas of development.*

---

## Our Philosophy

ActiveLearn is guided by several principles:

**Understanding over memorisation**

Knowing an answer is not the same as understanding why it is correct.

**Accessibility without intellectual compromise**

Educational content should be approachable without sacrificing accuracy or depth.

**Curiosity without boundaries**

Learning should not end where a textbook or curriculum ends.

**Independent thought**

Learners should be encouraged to question, investigate, experiment, and form their own conclusions.

**Knowledge without unnecessary duplication**

Educational content should be reusable across different curricula wherever the underlying concepts are shared.

**Education as a shared resource**

Essential educational content should remain freely accessible.

---

## Project Status

ActiveLearn is under active development.

Its long-term vision encompasses learning resources, educator contributions, and research publishing. These capabilities will be developed progressively.

The current development effort focuses on establishing the platform's foundations, including its frontend, backend architecture, database, and account systems.

Features described in this README represent a combination of established project direction and planned functionality. They should not be interpreted as claims that every feature is already operational.

---

## Technology Stack

The planned technology stack is:

| Component | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Backend | Cloudflare Workers |
| Backend framework | Hono |
| Database | Cloudflare D1 |
| Object storage | Cloudflare R2 |
| Validation | Zod |
| Testing | Vitest |
| Package manager | npm |
| API architecture | Versioned REST API |
| DNS and infrastructure | Cloudflare |

The frontend and backend are separate applications. Communication between them takes place through APIs.

The backend is responsible for application logic, authentication, validation, and data access. The frontend must not access the database directly.

---

## Repository Structure

```text
ActiveLearn/
├── backend/       # Backend application
├── database/      # Database schemas and migrations
├── docs/          # Project documentation
├── Storage/       # Storage-related resources
├── web/           # Frontend application
├── AGENTS.md      # Development instructions
├── ISSUES.md      # Known issues and deferred work
├── README.md      # Project overview
├── SECURITY.md    # Security requirements
├── TYPO.md        # Typography and font registry
└── .gitignore
```

The repository may evolve as development progresses. Directory contents and responsibilities should remain documented as the architecture develops.

---

## Architecture

ActiveLearn follows a modular architecture with clearly separated responsibilities.

### Frontend

The frontend provides the user-facing experience, including navigation, learning interfaces, and other platform features.

It is developed using React, Vite, and TypeScript.

### Backend

The backend handles application functionality and exposes versioned REST APIs.

The planned implementation uses Cloudflare Workers with Hono.

### Database

Cloudflare D1 provides the relational database layer.

The database stores account information, platform data, and other structured information required by the application.

### Storage

Cloudflare R2 is the planned object-storage solution for files and other suitable resources.

### Communication

The frontend communicates with the backend through APIs. The backend handles validation, application logic, and database operations.

---

## Getting Started

### Prerequisites

The planned development environment requires:

- Node.js
- npm
- Git
- Cloudflare Wrangler for backend and D1 development

### Frontend

The frontend application resides in `web/`.

```bash
cd web
npm install
npm run dev
```

Use the scripts defined in `web/package.json` for the available development, build, and verification commands.

### Backend and Database

Backend and database setup instructions will be documented as their initial implementations become available.

Cloudflare-specific development will use Wrangler and local D1 databases.

Do not assume that production infrastructure is configured merely because the project uses Cloudflare technologies.

---

## Development Guidelines

Development should follow the principles established in `AGENTS.md`.

The core workflow is:

1. Understand the requirement and existing implementation.
2. Plan the change.
3. Obtain approval for consequential decisions.
4. Implement the change carefully.
5. Test and verify the result.
6. Document relevant changes and limitations.

### Code Quality

- Prefer readable, maintainable implementations.
- Avoid unnecessary abstractions and dependencies.
- Keep components and modules appropriately separated.
- Validate external input.
- Handle errors explicitly.
- Test meaningful changes.
- Preserve existing functionality when extending the project.

### Design and User Experience

ActiveLearn follows a visual direction centred on warm curiosity.

The experience should feel human, expressive, inviting, and intellectually engaging.

The interface should prioritise:

- Clear information hierarchy.
- Readability and accessibility.
- Thoughtful whitespace.
- Meaningful interactions.
- Responsive layouts.
- Purposeful animations.
- Consistent design tokens and themes.

Avoid generic corporate styling and unnecessary dashboard-oriented design.

---

## Documentation

The following documents provide additional project guidance:

| Document | Purpose |
|---|---|
| `AGENTS.md` | Development instructions and project conventions |
| `SECURITY.md` | Security requirements and practices |
| `TYPO.md` | Typography and external font registry |
| `ISSUES.md` | Known issues, deferred work, and limitations |
| `README.md` | Project overview and getting started |

Documentation should remain consistent with the actual implementation.

---

## Roadmap

ActiveLearn is intended to grow incrementally.

Its broader development direction includes:

### Foundations
- Frontend architecture.
- Backend infrastructure.
- Database design and migrations.
- Account and authentication systems.
- Administration capabilities.

### Learning
- Subject and topic exploration.
- Educational content.
- Lessons and learning resources.
- Search and discovery.
- Personal learning history.

### Teaching
- Educator contributions.
- Educational resource creation.
- Content management.
- Knowledge sharing.

### Publishing
- Research publication.
- Original discoveries and findings.
- Researcher profiles.
- Knowledge dissemination.

The roadmap is indicative, not a promise of immediate availability. Features will be prioritised and developed as the project matures.

---

## Contributing

ActiveLearn aims to encourage meaningful contributions from people who care about education and accessible knowledge.

Contributions should align with the platform's mission and principles.

Before making changes:

1. Read `AGENTS.md`.
2. Understand the relevant architecture.
3. Check `ISSUES.md` for existing work and known limitations.
4. Keep changes focused and maintainable.
5. Test your contributions.
6. Update relevant documentation.

Contribution guidelines and workflows may be expanded as the project develops.

---

## Security

Security is an essential part of ActiveLearn's architecture.

Sensitive information must be handled responsibly, authentication credentials must never be stored in plaintext, and access to administrative functionality must be appropriately restricted.

Refer to [`SECURITY.md`](SECURITY.md) for the project's security requirements.

---

## Licence

The project's licensing terms have not yet been established.

Until a licence is explicitly selected and added to the repository, no permissions beyond those provided by applicable law should be assumed.

---

**ActiveLearn**

*Wonder · Explore · Create