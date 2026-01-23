sap.ui.define([], function () {
  "use strict";

  return {
    /**
     * Get the component instance
     * @param {sap.ui.core.mvc.Controller} oController - The controller instance
     * @returns {sap.ui.core.UIComponent} The component instance
     */
    getComponent: function (oController) {
      return oController.getOwnerComponent();
    },

    /**
     * Get the router instance
     * @param {sap.ui.core.mvc.Controller} oController - The controller instance
     * @returns {sap.ui.core.routing.Router} The router instance
     */
    getRouter: function (oController) {
      return this.getComponent(oController).getRouter();
    },

    /**
     * Navigate to a route with parameters
     * @param {sap.ui.core.mvc.Controller} oController - The controller instance
     * @param {string} sRouteName - Route name
     * @param {object} oParameters - Route parameters
     */
    navigateTo: function (oController, sRouteName, oParameters) {
      this.getRouter(oController).navTo(sRouteName, oParameters || {});
    },

    /**
     * Navigate back in history
     * @param {sap.ui.core.mvc.Controller} oController - The controller instance
     */
    navigateBack: function (oController) {
      const oHistory = sap.ui.core.routing.History.getInstance();
      const sPreviousHash = oHistory.getPreviousHash();
      if (sPreviousHash !== undefined) {
        window.history.go(-1);
      } else {
        this.navigateTo(oController, "RouteMain", {});
      }
    },

    /**
     * Show a success message
     * @param {string} sMessage - Message text
     * @param {object} oOptions - Additional options
     */
    showSuccessMessage: function (sMessage, oOptions) {
      sap.m.MessageBox.success(sMessage, oOptions || {
        title: "Success",
        onClose: null
      });
    },

    /**
     * Show an error message
     * @param {string} sMessage - Message text
     * @param {object} oOptions - Additional options
     */
    showErrorMessage: function (sMessage, oOptions) {
      sap.m.MessageBox.error(sMessage, oOptions || {
        title: "Error",
        onClose: null
      });
    },

    /**
     * Show an information message
     * @param {string} sMessage - Message text
     * @param {object} oOptions - Additional options
     */
    showInfoMessage: function (sMessage, oOptions) {
      sap.m.MessageBox.information(sMessage, oOptions || {
        title: "Information",
        onClose: null
      });
    },

    /**
     * Show a warning message
     * @param {string} sMessage - Message text
     * @param {object} oOptions - Additional options
     */
    showWarningMessage: function (sMessage, oOptions) {
      sap.m.MessageBox.warning(sMessage, oOptions || {
        title: "Warning",
        onClose: null
      });
    },

    /**
     * Show busy indicator
     */
    setBusy: function (bBusy) {
      sap.ui.core.BusyIndicator.show();
    },

    /**
     * Hide busy indicator
     */
    unsetBusy: function () {
      sap.ui.core.BusyIndicator.hide();
    },

    /**
     * Clone an object deeply
     * @param {object} oObject - Object to clone
     * @returns {object} Cloned object
     */
    deepClone: function (oObject) {
      return JSON.parse(JSON.stringify(oObject));
    },

    /**
     * Check if value is empty
     * @param {any} vValue - Value to check
     * @returns {boolean} True if empty
     */
    isEmpty: function (vValue) {
      if (vValue === null || vValue === undefined) return true;
      if (typeof vValue === "string") return vValue.trim().length === 0;
      if (Array.isArray(vValue)) return vValue.length === 0;
      if (typeof vValue === "object") return Object.keys(vValue).length === 0;
      return false;
    }
  };
});
