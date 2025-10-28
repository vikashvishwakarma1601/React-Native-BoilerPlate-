const en = {
  common: {
    ok: 'OK',
    cancel: 'Cancel',
    back: 'Back',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    create: 'Create',
    search: 'Search',
  },
  errorScreen: {
    title: 'Something went wrong!',
    friendlySubtitle:
      "We're sorry, but something went wrong. Please try again or contact support if the issue persists.",
    reset: 'RESET APP',
    traceTitle: 'Error from %{name} stack',
  },
  emptyStateComponent: {
    generic: {
      heading: 'No data found',
      content:
        "There's nothing to display yet. Create your first item to get started.",
      button: 'Get Started',
    },
  },
  errors: {
    invalidEmail: 'Invalid email address.',
  },
  helloWorldScreen: {
    title: 'Hello World!',
    subtitle: 'Welcome to BoilerPlate',
    description:
      'This is a clean React Native boilerplate created by Vikash Vishwakarma. Start building your amazing app from here!',
  },
}

export type Translations = typeof en
export default en
