const cds = require('@sap/cds');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parse/sync');

module.exports = async (srv) => {
  const db = cds.db;
  
  // Initialize database with sample data on first run
  cds.on('served', async () => {
    const existingData = await db.run(SELECT.from('servicenow_incidents_Incidents'));
    
    if (existingData.length === 0) {
      console.log('📦 Loading sample data from CSV...');
      try {
        const csvPath = path.join(__dirname, '../db/csv/servicenow_incidents-Incidents.csv');
        const csvContent = fs.readFileSync(csvPath, 'utf-8');
        const records = csv.parse(csvContent, {
          columns: true,
          skip_empty_lines: true
        });
        
        for (const record of records) {
          await db.run(
            INSERT.into('servicenow_incidents_Incidents').entries({
              ID: record.ID,
              number: record.number,
              title: record.title,
              description: record.description,
              priority: parseInt(record.priority) || 2,
              state: record.state,
              assignment_group: record.assignment_group,
              assigned_to: record.assigned_to,
              created_on: record.created_on,
              updated_on: record.updated_on,
              urgency: record.urgency,
              impact: record.impact,
              status: record.status
            })
          );
        }
        console.log(`✅ Loaded ${records.length} sample incidents`);
      } catch (error) {
        console.warn('⚠️ Could not load CSV data:', error.message);
      }
    }
  });
};
