$(function() {
    function TerminalFilteringModel(parameters) {
        var self = this;
        self.terminalViewModel = parameters[0];

        self.onAllBound = function(allViewModels) {
            // Enable all terminal filters by default
            console.log("filters " + self.terminalViewModel.filters)
            var filterRegexes = self.terminalViewModel.filters().map(function(f) {
                return f.regex();
            });
            self.terminalViewModel.activeFilters(filterRegexes);
        };
    }

    OCTOPRINT_VIEWMODELS.push({
        construct: TerminalFilteringModel,
        dependencies: ["terminalViewModel"],
        elements: []
    });
});
