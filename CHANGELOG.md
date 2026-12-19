# Changelog

All notable changes to Visionalign will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Professional code quality setup with ESLint and Prettier
- GitHub Actions CI/CD workflow for automated testing and deployment
- Comprehensive README with project structure and architecture guidelines
- CONTRIBUTING.md for developer guidelines
- Complete TypeScript strict mode compliance
- Enhanced documentation in CHANGELOG.md

### Changed
- Refactored app.ts to use proper service injection and signal management
- Updated task.service.ts with public accessibility modifiers
- Improved vision.service.ts with proper typing

### Fixed
- Fixed template references to use service methods instead of direct signal manipulation
- Resolved TypeScript compilation errors in component templates
- Added missing RouterOutlet import for proper routing support

## [0.1.0] - 2026-12-19

### Added
- Initial Angular 21 project setup with Tailwind CSS
- Vision management (long-term and short-term visions)
- Task management with focus levels and completion tracking
- Weekly bilan component for progress visualization
- Server-side rendering (SSR) support
- Local persistence using localStorage
- Service layer architecture with TaskService and VisionService
- Standalone Angular components

### Features
- Create, complete, and delete tasks
- Track task focus levels
- Manage and store user visions
- Calculate productivity statistics
- Responsive design for desktop and mobile
- Automatic data persistence

---

[Unreleased]: https://github.com/elomAglan/Visionalign/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/elomAglan/Visionalign/releases/tag/v0.1.0
