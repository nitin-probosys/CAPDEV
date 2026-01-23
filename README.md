# ServiceNow Incidents CAP Application

A SAP Cloud Application Programming (CAP) model application that integrates with ServiceNow to consume incident data and display it in a user-friendly UI.

## 📋 Overview

This application provides:
- **ServiceNow Integration**: Connects to ServiceNow incident table via REST API
- **OData Service**: Exposes incidents through standard OData protocol
- **SAP UI5 Frontend**: Modern web interface for viewing and managing incidents
- **Real-time Sync**: Sync incidents from ServiceNow to local database
- **Search & Filter**: Find incidents by number or description
- **Detailed View**: View incident details with full information

## 📁 Project Structure

```
CAPDEV/
├── db/
│   ├── data-model.cds          # Data model definition
│   └── csv/                     # Sample data
├── srv/
│   ├── incident-service.cds     # OData service definition
│   ├── incident-service.js      # Service implementation with ServiceNow integration
│   ├── server.js                # Express server configuration
│   └── config.json              # Configuration settings
├── app/
│   └── incidents/
│       └── webapp/
│           ├── manifest.json    # App manifest
│           ├── index.html       # Entry point
│           ├── Component.js     # UI5 Component
│           ├── controller/      # View controllers
│           ├── view/            # XML views
│           ├── i18n/            # Internationalization
│           └── css/             # Styles
├── package.json                 # Dependencies
├── .cdsrc.json                  # CDS configuration
├── .env.example                 # Environment variables template
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 16 or higher
- **npm**: Latest version
- **ServiceNow Account**: Dev instance with REST API access
- **SAP CAP CLI** (optional): `npm install -g @sap/cds-dk`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/nitin-probosys/CAPDEV.git
   cd CAPDEV
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure ServiceNow credentials**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your ServiceNow instance details:
   ```env
   SERVICENOW_INSTANCE=your_instance_name
   SERVICENOW_USERNAME=your_username
   SERVICENOW_PASSWORD=your_password
   ```

### Running the Application

**Development Mode** (with watch):
```bash
npm run dev
```

**Start Server**:
```bash
npm start
```

The application will be available at: `http://localhost:4004/incidents/`

## 📊 Features

### 1. Incident List View
- Displays all incidents in a searchable list
- Shows incident number, title, state, and assignment
- Color-coded state indicators (Success/Warning/Error)
- Click to view full incident details

### 2. Search & Filter
- Search incidents by number or description
- Real-time filtering as you type
- Efficient filtering on the client side

### 3. ServiceNow Integration
- **Sync Button**: Fetch latest incidents from ServiceNow API
- **Refresh Button**: Reload incidents from local database
- Automatic error handling and retry logic

### 4. Incident Details
- Complete incident information including:
  - Incident number and priority
  - Status, urgency, and impact
  - Assigned to and assignment group
  - Creation and update timestamps
  - Full description

### 5. Data Persistence
- SQLite database for local storage (development)
- CSV import for sample data
- Persistent incident synchronization

## 🔌 ServiceNow Integration

### API Endpoint
```
GET https://{instance}.service-now.com/api/now/table/incident
```

### Authentication
- **Type**: Basic Authentication
- **Username**: ServiceNow username
- **Password**: ServiceNow password

### Function: getIncidentsFromServiceNow()
Fetches incidents directly from ServiceNow API.

**Usage**:
```javascript
srv.run(req._.call('getIncidentsFromServiceNow'))
```

### Function: syncIncidents()
Syncs incidents from ServiceNow to local database.

**Usage**:
```javascript
oModel.callFunction("/syncIncidents", {
  method: "POST",
  success: function(oData) { ... },
  error: function(oError) { ... }
});
```

## 📡 OData Service

### Endpoints

**Read Incidents**:
```
GET /odata/v4/incident-service/Incidents
```

**Get Single Incident**:
```
GET /odata/v4/incident-service/Incidents('{ID}')
```

**Sync from ServiceNow**:
```
POST /odata/v4/incident-service/syncIncidents()
```

### Example Request
```bash
curl -X GET "http://localhost:4004/odata/v4/incident-service/Incidents" \
  -H "Accept: application/json"
```

## 🎨 UI Components

### Views
- **App.view.xml**: Main application container
- **IncidentList.view.xml**: List of incidents with search
- **IncidentDetail.view.xml**: Detailed incident view

### Controllers
- **App.controller.js**: Main controller for routing
- **IncidentList.controller.js**: List controller with search, sync, refresh
- **IncidentDetail.controller.js**: Detail view controller

### Internationalization
Supported languages configured in `i18n/i18n.properties`:
- English (default)
- Extensible to other languages

## 🔧 Configuration

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `SERVICENOW_INSTANCE` | ServiceNow instance name | `dev12345` |
| `SERVICENOW_USERNAME` | ServiceNow username | `admin` |
| `SERVICENOW_PASSWORD` | ServiceNow password | `YourPassword123` |
| `NODE_ENV` | Node environment | `development` |
| `PORT` | Server port | `4004` |

### CDS Configuration (.cdsrc.json)
```json
{
  "build": { "target": "gen" },
  "[development]": {
    "db": {
      "kind": "sqlite",
      "credentials": { "url": "db.sqlite" }
    }
  }
}
```

## 📦 Data Model

### Incidents Entity

```cds
entity Incidents : cuid, managed {
  number: String;                    // Incident number (INC0010001)
  title: String;                     // Short description
  description: String;               // Full description
  priority: Integer;                 // Priority level (1-5)
  state: String;                     // Current state
  assignment_group: String;          // Assignment group
  assigned_to: String;               // Assigned to user
  created_on: DateTime;              // Creation timestamp
  updated_on: DateTime;              // Update timestamp
  urgency: String;                   // Urgency level
  impact: String;                    // Impact level
  status: String;                    // Incident status
}
```

## 🧪 Testing

### Sample Data
The application includes sample incident data in CSV format:
- File: `db/csv/servicenow_incidents-Incidents.csv`
- Contains 5 sample incidents for testing

### Manual Testing
1. Start the application
2. Navigate to `http://localhost:4004/incidents/`
3. Search for incidents by number (e.g., "INC0010001")
4. Click on an incident to view details
5. Use the Refresh button to reload data
6. Use the Sync button to fetch from ServiceNow

## 🛠️ Build & Deploy

### Build for Production
```bash
npm run build
```

This creates optimized bundles in the `gen/` directory.

### Local SQLite Database
- Development database: `db.sqlite`
- Auto-created on first run
- Use CDS for migrations if needed

## 📝 Sample cURL Commands

### Get All Incidents
```bash
curl -X GET http://localhost:4004/odata/v4/incident-service/Incidents \
  -H "Content-Type: application/json"
```

### Get Specific Incident
```bash
curl -X GET http://localhost:4004/odata/v4/incident-service/Incidents\(\'550e8400-e29b-41d4-a716-446655440001\'\) \
  -H "Content-Type: application/json"
```

### Sync with ServiceNow
```bash
curl -X POST http://localhost:4004/odata/v4/incident-service/syncIncidents \
  -H "Content-Type: application/json"
```

## ⚠️ Important Notes

### Security Considerations
- **Never commit credentials**: Keep `.env` file in `.gitignore`
- **Use environment variables**: For sensitive data in production
- **Enable SSL/TLS**: In production environments
- **Implement proper authentication**: Use CAP's built-in auth providers

### ServiceNow API Limits
- **Rate Limiting**: ServiceNow may have API rate limits
- **Authentication**: Ensure user has necessary permissions on incident table
- **Network**: Ensure network connectivity to ServiceNow instance

### Database
- **Development**: SQLite (in-memory or file-based)
- **Production**: Use PostgreSQL, MySQL, or SAP HANA
- **Migrations**: Use CDS migration tools for schema changes

## 🐛 Troubleshooting

### Issue: Cannot connect to ServiceNow
**Solution**: 
- Verify credentials in `.env` file
- Check ServiceNow instance is accessible
- Ensure user has REST API permissions
- Check network connectivity

### Issue: Port 4004 already in use
**Solution**:
```bash
# Find process using port 4004
lsof -i :4004
# Kill the process (replace PID with actual process ID)
kill -9 <PID>
```

### Issue: Dependencies not installed
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [SAP CAP Documentation](https://cap.cloud.sap/docs/)
- [SAP UI5 Documentation](https://ui5.sap.com/)
- [ServiceNow REST API](https://developer.servicenow.com/dev.do#!/reference/api/vancouver/rest)
- [OData Protocol](https://www.odata.org/)

## 📄 License

ISC License - See package.json for details

## 👤 Author

Created for ServiceNow incident management integration

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Last Updated**: January 21, 2026