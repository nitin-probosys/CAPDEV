sap.ui.define([], function () {
  "use strict";

  return {
    /**
     * Format priority number to readable text
     * @param {number} iPriority - Priority level (1=High, 2=Medium, 3=Low)
     * @returns {string} Formatted priority
     */
    formatPriority: function (iPriority) {
      const mPriority = {
        1: "High",
        2: "Medium",
        3: "Low"
      };
      return mPriority[iPriority] || "Unknown";
    },

    /**
     * Get priority icon based on priority level
     * @param {number} iPriority - Priority level
     * @returns {string} Icon URL
     */
    getPriorityIcon: function (iPriority) {
      const mIcon = {
        1: "sap-icon://message-error",
        2: "sap-icon://message-warning",
        3: "sap-icon://message-information"
      };
      return mIcon[iPriority] || "sap-icon://status-inactive";
    },

    /**
     * Format status to UI5 ObjectStatus state
     * @param {string} sStatus - Status value
     * @returns {string} UI5 state (Success, Warning, Error, None)
     */
    formatStatus: function (sStatus) {
      const mStatus = {
        "Open": "Warning",
        "In Progress": "Information",
        "Resolved": "Success",
        "Closed": "Success",
        "On Hold": "Warning"
      };
      return mStatus[sStatus] || "None";
    },

    /**
     * Format date to readable format
     * @param {string|Date} dDate - Date to format
     * @returns {string} Formatted date
     */
    formatDate: function (dDate) {
      if (!dDate) return "";
      const oDate = new Date(dDate);
      return oDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    },

    /**
     * Format datetime to readable format
     * @param {string|Date} dDateTime - DateTime to format
     * @returns {string} Formatted datetime
     */
    formatDateTime: function (dDateTime) {
      if (!dDateTime) return "";
      const oDate = new Date(dDateTime);
      return oDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
  };
});
