$(function() {
    function DefaultSortViewModel(parameters) {
        var self = this;
        self.filesViewModel = parameters[0];

        self.onAllBound = function(allViewModels) {
            // Only set if the user hasn't explicitly chosen a sort
            // (listHelper stores current sorting in a ko.observable)
            var currentSort = self.filesViewModel.listHelper.currentSorting();
            if (currentSort === "name") {  // "name" is the OctoPrint default
                self.filesViewModel.listHelper.changeSorting("upload");
            }
        };
    }

    OCTOPRINT_VIEWMODELS.push({
        construct: DefaultSortViewModel,
        dependencies: ["filesViewModel"],
        elements: []
    });
});
