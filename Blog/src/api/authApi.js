// src/api/authApi.js
import axiosNoAuth from './axiosNoAuth';

const authApi = {
  login: (username, password) => {
    return axiosNoAuth.post('/auth/login', null, { params: { username, password } });
  },
  verifyOtp: (username, otp) => {
    return axiosNoAuth.post('/auth/verify-otp', null, { params: { username, otp } });
  }
};

export default authApi;
