# Blog2 - Angular Blog Application

A modern, feature-rich blog application built with **Angular 20** and enhanced with powerful development tools.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [Resources](#resources)
- [License](#license)

## ✨ Features

- Modern Angular 20 framework
- Responsive and interactive UI
- Component-based architecture
- Comprehensive testing setup (Unit & E2E)
- Production-ready build optimization
- Hot module reloading for faster development

## 📦 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher) or **yarn**
- **Angular CLI** (v20.1.4 or higher)

To install Angular CLI globally:

```bash
npm install -g @angular/cli@20.1.4
```

## 🚀 Installation

1. **Clone the repository**

```bash
git clone https://github.com/eklipse1999/Angular.git
cd Angular
```

2. **Install dependencies**

```bash
npm install
```

## 💻 Development

### Start the Development Server

Run the development server with live reload:

```bash
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The application will automatically reload whenever you modify source files.

### Generate New Components

Use Angular CLI to scaffold new components, directives, pipes, and services:

```bash
ng generate component component-name
ng generate directive directive-name
ng generate pipe pipe-name
ng generate service service-name
```

For a complete list of available schematics:

```bash
ng generate --help
```

## 🏗️ Building for Production

Create an optimized production build:

```bash
ng build --configuration production
```

Build artifacts will be stored in the `dist/` directory. The build automatically optimizes the application for performance and speed.

## 🧪 Testing

### Unit Tests

Run unit tests using the Karma test runner:

```bash
ng test
```

This command builds the application in watch mode and executes tests.

### End-to-End Tests

Run end-to-end tests:

```bash
ng e2e
```

Note: Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs (e.g., Cypress, Playwright).

## 📁 Project Structure

```
Angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   └── app.component.ts
│   ├── assets/
│   ├── styles/
│   └── main.ts
├── angular.json
├── tsconfig.json
├── package.json
└── README.md
```

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📚 Resources

- [Angular Official Documentation](https://angular.dev)
- [Angular CLI Guide](https://angular.dev/tools/cli)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Last Updated:** 2026-02-27
**Angular Version:** 20.1.4
**Maintained by:** eklipse1999