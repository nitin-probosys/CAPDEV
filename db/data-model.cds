namespace servicenow.incidents;

using { cuid, managed } from '@sap/cds/common';

entity Incidents : cuid, managed {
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

type IncidentResponse {
  result: array of {
    sys_id: String;
    number: String;
    short_description: String;
    description: String;
    priority: String;
    state: String;
    assignment_group: String;
    assigned_to: String;
    sys_created_on: String;
    sys_updated_on: String;
    urgency: String;
    impact: String;
    incident_state: String;
  }
}
