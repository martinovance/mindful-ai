export const getFirebaseAuthErrors = (errorCode: string) => {
  switch (errorCode) {
    // Login Errors
    case "auth/invalid-credential":
      return "The email or password you entered is incorrect.";
    case "auth/user-not-found":
      return "No account exists with this email address.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/user-disabled":
      return "This account has been disabled. Please contact support.";

    // Registration Errors
    case "auth/email-already-in-use":
      return "This email is already registered. Try logging in instead.";
    case "auth/weak-password":
      return "Your password is too weak. Please use at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";

    // General / System Errors
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";
    case "auth/internal-error":
      return "An internal server error occurred. Please try again later.";
    case "auth/operation-not-allowed":
      return "This sign-in method is currently disabled.";

    default:
      return "An unexpected error occurred. Please try again.";
  }
};
