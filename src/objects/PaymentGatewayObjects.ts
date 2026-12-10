export const PaymentGatewayObjects = {
  cardNumberFrame:
    'iframe[name="card.number"]',
  cardNumberInput: {
    // role: "textbox", name: "رقم البطاقة"
    xpath:"//input[@name='card.number']"
  },
  expiryDateInput: {
    // role: "textbox", name: "تاريخ الانتهاء"
    xpath:"//input[@aria-label='تاريخ الإنتهاء']"
  },
  cardHolderNameInput: {
    // role: "textbox", name: "اسم حامل البطاقة"
    xpath:"//input[@name='card.holder']"
  },
  cvvFrame:
    'iframe[name="card.cvv"]',
  cvvInput: {
    // role: "textbox", name: "رمز الحماية CVV"
    xpath:"//input[@name='card.cvv']"
  },
  payNowButton: {
    role: "button", name: "إدفع الأن"
  },
} as const;
