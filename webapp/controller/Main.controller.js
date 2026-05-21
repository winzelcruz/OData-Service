sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("sapips.training.odata.controller.Main", {
        onInit() {
            var oODataModel = this.getOwnerComponent().getModel();
            
            this._fetchNorthwindProducts(oODataModel);
        },
        _fetchNorthwindProducts: function (oModel) {
            var oView = this.getView();
            
            oModel.read("/Products", {
                urlParameters: {
                    "$select": "ProductID,ProductName,SupplierID,UnitPrice,QuantityPerUnit"
                },
                success: function (oData) {
                    var oLocalModel = new JSONModel(oData.results);
                    oView.setModel(oLocalModel, "localProducts");
                },
                error: function (oError) {
                    console.error("Failed to load Northwind data", oError);
                }
            });
        }
    });
});