export const UpdateBaladyPlusUrlObjects = {
    searchButton: {
        xpath: "//span[text()='بحث']"
    },
    getDirectionButton: {
        xpath: "//span[text()='احصل على الاتجاهات']/parent::button"
    },
    previewMap: {
        xpath: "//app-esri-map-view"
    },
    openBaladyPlusAppButton: {
        xpath: "//a[@data-nlog-area='download-button']"
    }

} as const