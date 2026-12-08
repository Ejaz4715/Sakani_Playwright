export const UpdateSakaniServicesObjects = {
    //CMS site
    emailInputfield: {
        xpath: "//input[@id='email']"
    },
    passwordInputfield: {
        xpath: "//input[@id='password']"
    },
    singInButton: {
        xpath: "//input[@id='login-button']"
    },
    sakaniOption: {
        xpath: "//h5[text()='Sakani']"
    },
    pagesSideMenuButton: {
        xpath: "//span[text()='Pages']"
    },
    eligibilityService: {
        xpath: "(//span[text()='التحقق من استحقاق الدعم السكني'])[1]"
    },
    //Configuration stuff
    serviceIntroduction: {
        xpath: "//a[text()='DGA Service Introduction']"
    },
    //false
    paymentChannelsToggle: {
        xpath: "(//button[@role='switch'])[5]"
    },
    //true
    serviceCostToggle: {
        xpath: "(//button[@role='switch'])[6]"
    },
    //false
    servicePostSmsToggle: {
        xpath: "(//button[@role='switch'])[8]"
    },
    //false
    serviceLanguagesToggle: {
        xpath: "(//button[@role='switch'])[7]"
    },

    requiredDocumentationButton: {
        xpath: "//a[text()='المستندات المطلوبة']"
    },
    //false
    requiredDocumentationToggle: {
        xpath: "(//button[@role='switch'])[1]"
    },

    termsAndConditionsButton: {
        xpath: "//a[text()='شروط الاستخدام']"
    },
    //false
    termsAndConditionsToggle: {
        xpath: "(//button[@role='switch'])[1]"
    },

    relatedServices: {
        xpath: "//a[text()='DGA Related Services']"
    },
    //false
    relatedServicesToggle: {
        xpath: "(//button[@role='switch'])[1]"
    },

    serviceRating: {
        xpath: "//a[text()='DGA Service Rating']"
    },
    //false
    serviceRatingToggle: {
        xpath: "(//button[@role='switch'])[1]"
    },
    //true
    launchDateToggle: {
        xpath: "(//button[@role='switch'])[3]"
    },

    backIconButton: {
        xpath: "//div[@class='editor-view--header-back-btn']"
    },
    saveButton: {
        xpath: "//span[text()='Save']/parent::button"
    },
    savedChanges: {
        xpath: "//span[text()='Changes saved']"
    },
    //User site
    servicesButton: {
        role: "button", name: "الخدمات", exact: true
    },
    eligibilityCheckService: {
        xpath: "//span[text()='التحقق من استحقاق الدعم السكني']"
    },
    serviceLanguages: {
        xpath: "//span/strong[text()='لغات الخدمة']"
    },
    servicePostSms: {
        xpath: "//span/strong[text()='رسائل نصية بعد الخدمة']"
    },
    serviceCost: {
        xpath: "//span/strong[text()='تكلفة الخدمة']"
    },
    paymentChannels: {
        xpath: "//span/strong[text()='قنوات الدفع']"
    },
    termsAndConditionsTab: {
        xpath: "//span[contains(text(),'شروط الاستخدام')]/parent::button"
    },
    requiredDocumentationTab: {
        xpath: "//span[contains(text(),'المستندات المطلوبة')]/parent::button"
    },
    relatedServiceSection: {
        xpath: "//div[@class='service-related']"
    },
    serviceRatingSection: {
        xpath: "//div[contains(@class,'service-rating-bar')]"
    },
    launchDateSection: {
        xpath: "//p[contains(text(),'تاريخ الإطلاق')]"
    }

} as const