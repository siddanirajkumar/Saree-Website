import { 
  registerUserInFirebase, 
  loginUserInFirebase, 
  logoutUserInFirebase, 
  resetUserPasswordInFirebase,
  getUserProfileFromFirebase,
  updateUserProfileInFirebase,
  getAllUsersFromFirebase
} from "../firebase/auth";

export const userService = {
  register: registerUserInFirebase,
  login: loginUserInFirebase,
  logout: logoutUserInFirebase,
  resetPassword: resetUserPasswordInFirebase,
  getProfile: getUserProfileFromFirebase,
  updateProfile: updateUserProfileInFirebase,
  getAllUsers: getAllUsersFromFirebase
};

export default userService;
