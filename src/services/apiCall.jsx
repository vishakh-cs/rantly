export const loginApi = {
  register: "api/register/",
  login: "api/login/",
  checkusername: "api/check_username/",
  securityQuestions: "/api/security_questions/",
};
export const otpLoginApi = {
  otpLogin: "api/send_otp_mail/",
  verifyOtp: "api/verify_otp_mail/",
};
export const forgetCredentialsApi = {
  forgetPassword: "api/forgot_password/",
  forgetUsername: "api/forgot_username/",
  changePassword: "api/change_password/",
};
export const paymentApi = {
  savePayment: "api/save_payment/",
};

export const phycraticsApi = {
  sentimentChart: "api/chat_sentiment-analysis",
  chatAnalysis: "api/chat-analytics",
  patientsUsersList: "api/all_users",
  userDisorderStatus: "api/user_disorder_status",
  chatSummary: "api/chat_summary",
  sentimentTrend: "api/sentiment-trend",
  emotionKeywords: "api/emotion-keywords",
  monthlyChatSessions: "api/monthly-chat-sessions",
  downloadPatientData: "api/patient_data",
  sentNudges: "api/send-checkin",
  addPatient: "api/patient/register",
  bulkNudgeSend: "api/send-bulk-checkin",
  sendFollowupMail: "api/send-followup-mail",
  notification :"api/notifications"
}