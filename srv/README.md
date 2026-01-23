# Backend Service Documentation

## Overview

The backend service (`srv/incident-service.js`) is built using SAP CAP and provides OData v4 API for incident management with ServiceNow integration.

## Service Endpoints

### OData Service Base URL
```
/odata/v4/incident-service/
```

### Available Endpoints

#### 1. Read Incidents
**Endpoint**: `GET /odata/v4/incident-service/Incidents`

**Description**: Retrieves all incidents from the database

**Request**:
```bash
curl -X GET "http://localhost:4002/odata/v4/incident-service/Incidents"
```

**Response**:
```json
{
  "value": [
    {
      "ID": "123e4567-e89b-12d3-a456-426614174000",
      "number": "INC0001",
      "title": "System Down",
      "description": "Production system is down",
      "priority": 1,
      "state": "new",
      "assignment_group": "IT Support",
      "assigned_to": "John Doe",
      "created_on": "2026-01-21T08:00:00Z",
      "updated_on": "2026-01-21T08:00:00Z",
      "urgency": "1",
      "impact": "1",
      "status": "open"
    }
  ]
}
```

#### 2. Get Incident by ID
**Endpoint**: `GET /odata/v4/incident-service/Incidents(ID)`

**Example**:
```bash
curl -X GET "http://localhost:4002/odata/v4/incident-service/Incidents('123e4567-e89b-12d3-a456-426614174000')"
```

#### 3. Sync Incidents from ServiceNow
**Endpoint**: `POST /odata/v4/incident-service/syncIncidents()`

**Description**: Fetches incidents from ServiceNow and updates local database

**Request**:
```bash
curl -X POST "http://localhost:4002/odata/v4/incident-service/syncIncidents()"
```

**Response**:
```json
{
  "message": "50 incidents synced successfully"
}
```

#### 4. Get ServiceNow Incidents
**Endpoint**: `POST /odata/v4/incident-service/getIncidentsFromServiceNow()`

**Description**: Fetches incidents from ServiceNow API (read-only)

**Request**:
```bash
curl -X POST "http://localhost:4002/odata/v4/incident-service/getIncidentsFromServiceNow()"
```

## Implementation Details

### Error Handling

All endpoints implement comprehensive error handling:

- **500 Internal Server Error**: Backend processing error
- **401 Unauthorized**: Authentication failure
- **404 Not Found**: Resource not found
- **400 Bad Request**: Invalid input parameters

### Logging

Service logs are output to console with the prefix `[incident-service]`. Examples:

```
[incident-service] - INFO: Reading incidents from database
[incident-service] - INFO: Fetching incidents from ServiceNow
[incident-service] - ERROR: Error reading incidents: Database connection failed
```

### Helper Functions

#### callServiceNowAPI(endpoint, params)
Handles all ServiceNow API calls with:
- Authentication
- Error handling
- Timeout management
- Request/response transformation

#### transformIncident(incident)
Converts ServiceNow incident format to internal format:
- Maps field names
- Provides default values
- Ensures data consistency

### Database Operations

#### CREATE
```javascript
INSERT.into('servicenow_incidents_Incidents').entries(incident)
```

#### READ
```javascript
SELECT.from('servicenow_incidents_Incidents')
```

#### UPDATE
```javascript
UPDATE('servicenow_incidents_Incidents').with(updatedIncident)
```

#### DELETE
```javascript
DELETE.from('servicenow_incidents_Incidents')
```

## Configuration

### Environment Variables

Set in `.env` file:
```
SERVICENOW_INSTANCE=dev123456
SERVICENOW_USERNAME=admin
SERVICENOW_PASSWORD=your_password
```

### Database Configuration

Edit `.cdsrc.json`:
```json
{
  "requires": {
    "db": {
      "kind": "sqlite",
      "credentials": {
        "url": "db.sqlite"
      }
    }
  }
}
```

## Performance Considerations

- Query Optimization: Use OData filters
- Connection Pooling: Handled by CDS
- Caching: Implement at frontend level
- Pagination: Supported via OData

## Security

- Use HTTPS in production
- Secure credential management
- Input validation
- CORS configuration
- Rate limiting (recommended)

## Testing

### Manual Testing with curl

1. Read all incidents:
```bash
curl "http://localhost:4002/odata/v4/incident-service/Incidents"
```

2. Sync from ServiceNow:
```bash
curl -X POST "http://localhost:4002/odata/v4/incident-service/syncIncidents()"
```

3. Check service status:
```bash
curl "http://localhost:4002/health"
```

### Unit Tests

Run tests:
```bash
npm test
```

## Troubleshooting

### ServiceNow Connection Fails
- Check `SERVICENOW_INSTANCE` environment variable
- Verify username and password
- Ensure ServiceNow instance is accessible
- Check network connectivity

### Database Lock
- Ensure only one instance is running
- Delete `db.sqlite` if corrupted
- Check file permissions

### Memory Issues
- Monitor with `node --inspect`
- Implement pagination for large datasets
- Use connection pooling

## API Documentation

For detailed OData query examples, see OData documentation:
- Filters: `$filter`
- Sorting: `$orderby`
- Pagination: `$skip`, `$top`
- Projection: `$select`

Example:
```bash
curl "http://localhost:4002/odata/v4/incident-service/Incidents?$filter=priority eq 1&$orderby=created_on desc&$top=10"
```

## Future Enhancements

- [ ] Incident creation from UI
- [ ] Update incident status
- [ ] Delete incidents
- [ ] Batch operations
- [ ] Real-time synchronization
- [ ] Analytics endpoints
- [ ] Advanced filtering
