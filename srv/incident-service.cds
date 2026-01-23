using { servicenow.incidents } from '../db/data-model';

service IncidentService {
  type IncidentResponse {
    ID: String;
    number: String;
    title: String;
    description: String;
    priority: Integer;
    state: String;
    assignment_group: String;
    assigned_to: String;
    created_on: DateTime;
    updated_on: DateTime;
    urgency: String;
    impact: String;
    status: String;
  }

  entity Incidents as projection on incidents.Incidents;
  
  function getIncidentsFromServiceNow() returns array of IncidentResponse;
  function syncIncidents() returns { message: String };
}
