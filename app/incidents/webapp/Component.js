sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel",
  "sap/ui/Device"
], function (UIComponent, JSONModel, Device) {
  "use strict";

  return UIComponent.extend("servicenow.incidents.app.Component", {
    metadata: {
      manifest: "manifest.json",
      rootView: {
        viewName: "servicenow.incidents.app.view.App",
        type: "XML",
        async: true,
        id: "app"
      }
    },

    init: function () {
      // Call the base component's init method
      UIComponent.prototype.init.apply(this, arguments);
    },

    getContentDensityClass: function () {
      if (!this._sContentDensityClass) {
        if (!Device.support.touch) {
          this._sContentDensityClass = "sapUiSizeCompact";
        } else {
          this._sContentDensityClass = "sapUiSizeCozy";
        }
      }
      return this._sContentDensityClass;
    }
  });
});
