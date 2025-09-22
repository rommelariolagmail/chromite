interface contentItem {
  title: string;
  content: string;
}

export const CONTENT_LIST: Record<string, contentItem> = {
  welcomeLabel: {
    title: 'Welcome to FYB',
    content: ''
  },
  signInToContinueLabel: {
    title: 'Sign in to continue',
    content: ''
  },
  signInLabel: {
    title: 'Sign In',
    content: ''
  },
  emailLabel: {
    title: 'Email',
    content: ''
  },
  emailPlaceholder: {
    title: 'Email Address',
    content: ''
  },
  passwordLabel: {
    title: 'Password',
    content: ''
  },
  passwordPlaceholder: {
    title: 'Password',
    content: ''
  },
  rememberMeLabel: {
    title: 'Remember Me',
    content: ''
  },
  forgotPasswordLabel: {
    title: 'Forgot Password?',
    content: ''
  },
  loginLabel: {
    title: 'Login',
    content: ''
  },
  alreadyHaveAnAccountLabel: {
    title: 'Already have an account?',
    content: 'Login',
  },

  //register labels
  affiliateRegistrationLabel: {
    title: 'Register and become an affiliate!',
    content: ''
  },
  firstNameLabel: {
    title: 'First Name',
    content: ''
  },
  lastNameLabel: {
    title: 'Last Name',
    content: ''
  },
  userNameLabel: {
    title: 'Username',
    content: ''
  },
  userNamePlaceholder: {
    title: 'Username',
    content: ''
  },
  confirmPasswordLabel: {
    title: 'Confirm Password',
    content: ''
  },
  confirmPasswordPlaceholder: {
    title: 'Confirm Password',
    content: ''
  },
  registerLabel: {
    title: 'Register',
    content: ''
  },
  signUpLabel: {
    title: 'Not yet an affiliate?',
    content: 'Sign up now',
  }
};
