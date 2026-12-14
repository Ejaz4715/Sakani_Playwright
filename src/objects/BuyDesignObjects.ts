export const BuyDesignObjects = {
	servicesButton: {
		role: "button", name: "الخدمات", exact: true
	},
	viewAllServicesButton: {
		role: "button", name: "عرض جميع الخدمات"
	},
	selfConstructionServiceLink: {
		// role: "link",
		// name: "حلول البناء الذاتي بخدمات مميزة ومتنوعة تسرّع لك عملية البناء الذاتي لوحدتك السك",
		xpath:"//a[@href='/services/construction-solutions']"
	},
	viewDetailsLink: {
		role: "link", name: "عرض التفاصيل"
	},
	advancedSearchToggle: {
		role: "checkbox"
	},
	combobox: {
		role: "combobox"
	},
	designCrewOption: {
		role: "option", name: "TestCrew test"
	},
	viewDesignProfileText: {
		text: "عرض ملف تعريف التصميم"
	},
	viewText: {
		text: "عرض"
	},
	buyDesignButton: {
		role: "button", name: "شراء التصميم"
	},
	designOnlyText: {
		text: "تصميم فقط"
	},
	designWithFittingOption: {
		xpath:"(//app-choose-additional-package-card)[2]"
	},
	designWithFittingAndBuildingPermitOption: {
		xpath:"(//app-choose-additional-package-card)[3]"
	},
	continueButton: {
		role: "button", name: "المتابعة"
	},
	alignmentCheckbox: {
		xpath:"(//input[@type='checkbox'])[1]"
	},
	alignmentInput: {
		role: "textbox", name: "0"
	},
	wantFittingServiceButton: {
		role: "button",
		name: "نعم ، أرغب بخدمة المواءمة",
	},
	termsAndConditionsCheckbox: {
		role: "checkbox",
		name: "أقر بمراجعة البنود والشروط الجديدة المتعلقة بالإصدار تصاريح البناء التي تمت المو",
	},
	payNowButton: {
		role: "button", name: "ادفع الآن"
	},
	paymentSuccessHeading: {
		role: "heading", name: "تم الدفع بنجاح!"
	},
} as const