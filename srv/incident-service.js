const cds = require('@sap/cds');
const axios = require('axios');

const logger = cds.log('incident-service');

module.exports = cds.service.impl(async (srv) => {
  // ServiceNow credentials configuration
  const SERVICENOW_CONFIG = {
    instance: process.env.SERVICENOW_INSTANCE || 'your_instance',
    username: process.env.SERVICENOW_USERNAME || 'admin',
    password: process.env.SERVICENOW_PASSWORD || 'password',
    table: 'incident'
  };

  // Get database reference
  const db = cds.db;

  /**
   * Helper function to handle ServiceNow API calls
   */
  const callServiceNowAPI = async (endpoint, params = {}) => {
    if (!SERVICENOW_CONFIG.instance || SERVICENOW_CONFIG.instance === 'your_instance') {
      throw new Error('ServiceNow instance not configured. Set SERVICENOW_INSTANCE environment variable.');
    }

    const url = `https://${SERVICENOW_CONFIG.instance}.service-now.com/api/now/${endpoint}`;
    try {
      logger.info(`Calling ServiceNow API: ${endpoint}`);
      const response = await axios.get(url, {
        auth: {
          username: SERVICENOW_CONFIG.username,
          password: SERVICENOW_CONFIG.password
        },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        params: params,
        timeout: 30000
      });
      return response.data;
    } catch (error) {
      logger.error('ServiceNow API Error:', error.message);
      throw new Error(`ServiceNow API Error: ${error.message}`);
    }
  };

  /**
   * Transform ServiceNow incident data to internal format
   */
  const transformIncident = (incident) => {
    return {
      ID: incident.sys_id,
      number: incident.number,
      title: incident.short_description || 'Untitled',
      description: incident.description || '',
      priority: parseInt(incident.priority) || 3,
      state: incident.state || 'new',
      assignment_group: incident.assignment_group || '',
      assigned_to: incident.assigned_to || '',
      created_on: incident.sys_created_on || new Date().toISOString(),
      updated_on: incident.sys_updated_on || new Date().toISOString(),
      urgency: incident.urgency || '3',
      impact: incident.impact || '3',
      status: incident.incident_state || 'new'
    };
  };

  // Function to fetch incidents
  srv.on('READ', 'Incidents', async (req) => {
    try {
      logger.info('Reading incidents from database');
      return await db.run(SELECT.from('servicenow_incidents_Incidents'));
    } catch (error) {
      logger.error('Error reading incidents:', error.message);
      req.error(500, 'Failed to read incidents');
      return [];
    }
  });

  // Function to call ServiceNow API
  srv.on('function', 'getIncidentsFromServiceNow', async (req) => {
    try {
      logger.info('Fetching incidents from ServiceNow');
      const response = await callServiceNowAPI(`table/${SERVICENOW_CONFIG.table}`, {
        sysparm_limit: 100,
        sysparm_exclude_reference_link: true
      });

      if (!response.result || !Array.isArray(response.result)) {
        throw new Error('Invalid response from ServiceNow');
      }

      const incidents = response.result.map(incident => transformIncident(incident));
      logger.info(`Successfully fetched ${incidents.length} incidents from ServiceNow`);
      return incidents;
    } catch (error) {
      logger.error('Error fetching incidents from ServiceNow:', error.message);
      req.error(500, `Failed to fetch incidents: ${error.message}`);
    }
  });

  // Sync incidents from ServiceNow to local database
  srv.on('function', 'syncIncidents', async (req) => {
    try {
      logger.info('Starting incident sync');
      const incidents = await srv.run(req._.call('getIncidentsFromServiceNow'));

      if (!incidents || incidents.length === 0) {
        logger.warn('No incidents to sync');
        return { message: 'No incidents to sync' };
      }

      // Clear existing incidents and insert new ones
      await db.run(DELETE.from('servicenow_incidents_Incidents'));
      logger.info('Cleared existing incidents');

      for (const incident of incidents) {
        await db.run(
          INSERT.into('servicenow_incidents_Incidents').entries(incident)
        );
      }

      logger.info(`${incidents.length} incidents synced successfully`);
      return { message: `${incidents.length} incidents synced successfully` };
    } catch (error) {
      logger.error('Error syncing incidents:', error.message);
      req.error(500, `Failed to sync incidents: ${error.message}`);
    }
  });
});
