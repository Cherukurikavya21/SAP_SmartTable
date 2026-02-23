sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("smarttable.controller.table", {
        onInit() {
        },

        onBeforeRebindTable: function (oEvent) {
    var p = oEvent.getParameter("bindingParams");
    p.parameters = p.parameters || {};
    p.parameters.expand = "Category";
}
    });
});