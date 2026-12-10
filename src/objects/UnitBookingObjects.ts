export const UnitBookingObjects = {
  termsCheckbox:
    "//input[@formcontrolname='accepted_term']",
  confirmButton: {
    role: "button", name: "تأكيد"
  },
  payBookingFeeButton: {
    role: "button", name: "دفع رسوم الحجز"
  },
  madaPaymentTitle: {
    title: "الدفع بواسطة مدى"
  },
  continueToSavePaymentButton: {
    xpath:"//button[@id='payNowBtn']"
  }
} as const;

