# ServiceNow Incidents App - Frontend

SAP UI5 Fiori application for managing ServiceNow incidents.

## Structure

```
webapp/
├── Component.js           # Root component definition
├── manifest.json          # Application metadata and configuration
├── index.html             # Entry point
├── controller/            # MVC Controllers
│   ├── App.controller.js
│   ├── IncidentList.controller.js
│   └── IncidentDetail.controller.js
├── view/                  # XML Views
│   ├── App.view.xml
│   ├── IncidentList.view.xml
│   └── IncidentDetail.view.xml
├── model/                 # Data models and bindings
├── util/                  # Utility functions
│   ├── formatter.js       # Value formatters
│   └── helper.js          # Helper functions
├── css/                   # Stylesheets
├── i18n/                  # Internationalization files
└── localService/          # Mock data (optional)
```

## Getting Started

### Prerequisites
- Node.js v16+
- SAP UI5 compatible browser

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:4002/app/incidents/webapp/`

### Build

```bash
npm run build
```

## Features

- **List View**: Display all incidents
- **Detail View**: View incident details
- **Sync**: Sync incidents from ServiceNow
- **Search & Filter**: Find incidents by number or title
- **Responsive Design**: Works on desktop, tablet, and mobile

## Architecture

### MVC Pattern
- **Model**: OData service binding
- **View**: XML-based UI definitions
- **Controller**: Business logic and event handling

### Utilities
- **formatter.js**: Formatting functions for dates, status, priority
- **helper.js**: Common utility functions and navigation helpers

## Component Lifecycle

1. **Component Init**: Initializes the root component
2. **View Creation**: Loads root view from manifest
3. **Router Initialization**: Sets up navigation routes
4. **Data Loading**: Fetches incidents on first access

## Best Practices

- Always use try-catch for error handling
- Log important events using console
- Use helper functions for common operations
- Utilize formatters for UI value transformation
- Handle empty/null data gracefully

## Dependencies

- `@sap/cds`: SAP Cloud Application Programming Model
- `sap.ui.core`: SAP UI5 core library
- `sap.m`: SAP UI5 mobile controls
- `sap.f`: SAP UI5 Fiori controls
