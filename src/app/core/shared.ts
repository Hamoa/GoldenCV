export class Shared {
  static API = 'http://localhost:8080/v1';

  //routes
  static LOGIN = '/auth/login';
  static REGISTER = '/auth/register';
  static RESET_PASSWORD = '/auth/resetpassword';
  static CONTROL_OTP = '/auth/controlotp';
  static CONFIRM_RESET_PASSWORD = '/auth/confirmResetPassword';
  static PROFILE_USER = '/user/profile';
  static STAT_USER = '/userstatistic';
  static All_CV = '/cv/getAllByUserId';
  static CREATE_CV = '/cv/create';
  static DELETE_CV = '/cv/delete';
  static TRANSLATE_CV = '/cv/translate';
}
