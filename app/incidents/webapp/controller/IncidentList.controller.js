sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/ui/core/BusyIndicator",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "servicenow/incidents/app/util/formatter",
  "servicenow/incidents/app/util/helper"
], function (Controller, JSONModel, MessageBox, BusyIndicator, Filter, FilterOperator, formatter, helper) {
  "use strict";

  return Controller.extend("servicenow.incidents.app.controller.IncidentList", {
    
    formatter: formatter,

    onInit: function () {
      try {
        const oModel = this.getView().getModel();
        if (!oModel) {
          throw new Error("OData model not found");
        }
        this._loadIncidents();
      } catch (error) {
        helper.showErrorMessage(`Initialization error: ${error.message}`);
        console.error("Init Error:", error);
      }
    },

    _loadIncidents: function () {
      try {
        BusyIndicator.show();
        const oModel = this.getView().getModel();
        
        oModel.read("/Incidents", {
          success: (oData) => {
            BusyIndicator.hide();
            console.log("Incidents loaded:", oData);
            this._updateUI(oData);
          },
          error: (oError) => {
            BusyIndicator.hide();
            const sMessage = oError.responseText ? JSON.parse(oError.responseText).error.message : oError.message;
            helper.showErrorMessage(`Failed to load incidents: ${sMessage}`);
            console.error("Load Error:", oError);
          }
        });
      } catch (error) {
        BusyIndicator.hide();
        helper.showErrorMessage(`Error loading incidents: ${error.message}`);
        console.error("Load Incidents Error:", error);
      }
    },

    _updateUI: function (oData) {
      try {
        const oView = this.getView();
        const oTable = oView.byId("incidentsTable");
        if (oTable) {
          const oModel = new JSONModel(oData);
          oView.setModel(oModel, "incidents");
        }
      } catch (error) {
        console.error("UI Update Error:", error);
      }
    },

    onRefresh: function () {
      try {
        this._loadIncidents();
      } catch (error) {
        helper.showErrorMessage(`Error refreshing incidents: ${error.message}`);
        console.error("Refresh Error:", error);
      }
    },

    onSync: function () {
      try {
        BusyIndicator.show();
        const oModel = this.getView().getModel();
        
        oModel.callFunction("/syncIncidents", {
          method: "POST",
          success: (oData) => {
            BusyIndicator.hide();
            helper.showSuccessMessage(oData.message || "Incidents synced successfully from ServiceNow");
            this._loadIncidents();
          },
          error: (oError) => {
            BusyIndicator.hide();
            const sMessage = oError.responseText ? JSON.parse(oError.responseText).error.message : oError.message;
            helper.showErrorMessage(`Sync failed: ${sMessage}`);
            console.error("Sync Error:", oError);
          }
        });
      } catch (error) {
        BusyIndicator.hide();
        helper.showErrorMessage(`Error during sync: ${error.message}`);
        console.error("Sync Function Error:", error);
      }
    },

    onSearch: function (oEvent) {
      const sValue = oEvent.getParameter("value");
      const oList = this.getView().byId("incidentList");
      const oBinding = oList.getBinding("items");
      
      const aFilters = [];
      if (sValue) {
        aFilters.push(
          new Filter("number", FilterOperator.Contains, sValue),
          new Filter("title", FilterOperator.Contains, sValue)
        );
      }
      
      oBinding.filter(aFilters, "Application");
    },

    onIncidentSelect: function (oEvent) {
      try {
        const oItem = oEvent.getParameter("listItem");
        const oContext = oItem.getBindingContext();
        if (!oContext) {
          throw new Error("Unable to get incident context");
        }
        const oIncident = oContext.getObject();
        if (!oIncident.ID) {
          throw new Error("Incident ID not found");
        }
        helper.navigateTo(this, "RouteDetail", { incidentId: oIncident.ID });
      } catch (error) {
        helper.showErrorMessage(`Navigation error: ${error.message}`);
        console.error("Navigate Error:", error);
      }
    },

    getRouter: function () {
      return helper.getRouter(this);
    }
  });
});
