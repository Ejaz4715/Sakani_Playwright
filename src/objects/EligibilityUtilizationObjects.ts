export const EligibilityUtilizationObjects = {
  banner: 'app-banner-action',
  utilizationStatus: /You’re eligible for housing support!|Your home is reserved|Your land is reserved|Your financing application is in progress|Your housing support contract is signed/,
  bannerMessages: {
    noUtilization: {
      title: 'You’re eligible for housing support!',
      description:
        'Good news! 💚 You’re eligible for housing support. You haven’t started using your support yet, so take your time to explore the available options and find what feels right for you.',
    },
    offPlanReserved: {
      title: 'Your home is reserved',
      description: 'Great news! 🎉 Your off-plan home has been successfully reserved. You’ve taken an important step toward your new home, and you can follow your reservation details anytime.',
    },
    mohLandReserved: {
      title: 'Your land is reserved',
      description: 'Great news! 🌱 Your land has been successfully reserved. You’re one step closer to building your future home, and you can follow your reservation details anytime.',
    },
    financingInProgress: {
      title: 'Your financing application is in progress',
      description:
        'You’re making progress! ✨ Your financing application with the Real Estate Development Fund is active. You can check your application details and stay updated on your progress here.',
    },
    redfContractSigned: {
      title: 'Your housing support contract is signed',
      description: 'Congratulations! 🎉 Your housing support contract with the Real Estate Development Fund has been signed. This is an important milestone in your journey toward owning your home.',
    },
    offPlanContractSigned: {
      title: 'Your housing support contract is signed',
      description: 'Congratulations! 🎉 Your housing support contract for your off-plan home has been signed. Your approved contract is ready whenever you’d like to review it.',
    },
    mohLandContractSigned: {
      title: 'Your housing support contract is signed',
      description: 'Congratulations! 🎉 Your housing support contract for your land has been signed. Your approved contract is ready whenever you’d like to review it.',
    },
  },
  reservationDetailsButton: {
    role: 'button',
    name: 'View reservation details',
    exact: true,
  },
  bookingHeading: {
    role: 'heading',
    name: /^Booking\s/i,
  },
  applicationDetailsButton: {
    role: 'button',
    name: 'View application details',
    exact: true,
  },
  applicationDetailsHeading: {
    role: 'heading',
    name: 'Application details',
    exact: true,
  },
  startServiceButton: {
    role: 'button',
    name: /Start service/i,
  },
  supportContractButton: {
    role: 'button',
    name: 'View support contract',
    exact: true,
  },
  supportContractDialog: {
    role: 'dialog',
  },
  supportContractDialogTitle: 'View support contract',
  contractPdfFrame: 'iframe',
} as const;
