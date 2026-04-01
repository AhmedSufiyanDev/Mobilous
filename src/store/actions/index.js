import {
  errorHandlerSuccess,
  loginFailure,
  loginStart,
  loginSuccess,
  logout,
  logoutSuccess,
  signupFailure,
  signupStart,
  signupSuccess,
  resetEmailSentFailure,
  resetEmailSentStart,
  resetEmailSentSuccess,
  resetPasswordFailure,
  resetPasswordStart,
  resetPasswordSuccess,
  sendOtp, sendOtpSuccess, sendOtpFailure,
  addOtp , addOtpSuccess, addOtpFailure,
  sendQuery, sendQuerySuccess, sendQueryFailure,
  getConfig,
  getConfigSuccess,
  getConfigFailure,
  getViews,
  //getViewsSuccess,
  getViewsFailure
} from "./auth";

import { dashboardErrorHandlerSuccess, dashboardFailure, dashboardStart, dashboardSuccess, } from "./dashboard";
 
import {
  addNewUser,
  deleteUser,
  deleteUserFailure,
  deleteUserSuccess,
  getUserData,
  getUserDataFailure,
  getUserDataSuccess,
  getUsersList,
  getUsersListFailure,
  getUsersListSuccess,
  messageHandler,
  updateUser,
  updateUserFailure,
  updateUserSuccess,
  setUserServicesList,
} from './user';

import {
  getDepartments,getDepartmentsSuccess,getDepartmentsFailure,
  getTechnologies,getTechnologiesSuccess,getTechnologiesFailure,
  getEmployee,getEmployeeSuccess,getEmployeeFailure,
  submitContactUs,submitContactUsSuccess,submitContactUsFailure,
  getTechnologyById,getTechnologyByIdSuccess,getTechnologyByIdFailure,
} from './general';


export {

  // auth actions/
  signupStart, signupSuccess, signupFailure,
  loginStart, loginSuccess, loginFailure, errorHandlerSuccess,
  resetEmailSentFailure, resetEmailSentStart, resetEmailSentSuccess,
  resetPasswordFailure, resetPasswordStart, resetPasswordSuccess,
  logout, logoutSuccess,
  dashboardStart, dashboardSuccess, dashboardFailure, dashboardErrorHandlerSuccess,
  sendOtp, sendOtpSuccess, sendOtpFailure,
  addOtp , addOtpSuccess, addOtpFailure,
  sendQuery, sendQuerySuccess, sendQueryFailure,
  getConfig,getConfigSuccess,getConfigFailure,
  getViews,getViewsFailure,

  // user actions
  getUsersList, getUsersListSuccess, getUsersListFailure,
  addNewUser, getUserData, getUserDataSuccess, getUserDataFailure,
  updateUser, updateUserSuccess, updateUserFailure,
  deleteUser, deleteUserSuccess, deleteUserFailure, messageHandler,
  setUserServicesList,
  
  // General
  getDepartments,getDepartmentsSuccess,getDepartmentsFailure,
  getTechnologies,getTechnologiesSuccess,getTechnologiesFailure,
  getEmployee,getEmployeeSuccess,getEmployeeFailure,
  submitContactUs,submitContactUsSuccess,submitContactUsFailure,
  getTechnologyById,getTechnologyByIdSuccess,getTechnologyByIdFailure,
};
