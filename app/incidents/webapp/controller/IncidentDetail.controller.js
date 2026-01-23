sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "servicenow/incidents/app/util/formatter",
  "servicenow/incidents/app/util/helper"
], function (Controller, JSONModel, formatter, helper) {
  "use strict";

  return Controller.extend("servicenow.incidents.app.controller.IncidentDetail", {
    
    formatter: formatter,

    onInit: function () {
      try {
        this.getRouter().getRoute("RouteDetail").attachPatternMatched(this._onRouteMatched, this);
        const oModel = new JSONModel();
        this.getView().setModel(oModel, "incident");
      } catch (error) {
        helper.showErrorMessage(`Initialization error: ${error.message}`);
        console.error("Init Error:", error);
      }
    },

    _onRouteMatched: function (oEvent) {
      try {
        const sIncidentId = oEvent.getParameter("arguments").incidentId;
        if (!sIncidentId) {
          throw new Error("Incident ID not provided");
        }
        this._loadIncident(sIncidentId);
      } catch (error) {
        helper.showErrorMessage(`Route match error: ${error.message}`);
        console.error("Route Match Error:", error);
      }
    },

    _loadIncident: function (sIncidentId) {
      const oModel = this.getView().getModel();
      const sPath = `/Incidents('${sIncidentId}')`;
      
      oModel.read(sPath, {
        success: (oData) => {
          const oIncidentModel = this.getView().getModel("incident");
          oIncidentModel.setData(oData);
        },
        error: (oError) => {
          console.error("Error loading incident:", oError);
        }
      });
    },

    onNavBack: function () {
      try {
        helper.navigateBack(this);
      } catch (error) {
        helper.showErrorMessage(`Navigation error: ${error.message}`);
        console.error("Navigate Back Error:", error);
      }
    },

    getRouter: function () {
      return helper.getRouter(this);
    }
  });
});
