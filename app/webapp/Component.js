sap.ui.define([
  "sap/ui/core/UIComponent"
], function (UIComponent) {
  "use strict";

  return UIComponent.extend("servicenow.incidents.app.Component", {
    metadata: {
      manifest: "manifest.json"
    },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);
    }
  });
});
