sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("servicenow.incidents.app.controller.App", {
    onInit: function () {
      // Router will be initialized by the Component
    },

    getRouter: function () {
      return sap.ui.core.UIComponent.getRouterFor(this);
    }
  });
});
