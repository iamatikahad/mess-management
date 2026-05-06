import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/api_service.dart';
import '../models/user.dart';

class AuthProvider extends ChangeNotifier {
  User? _user;
  String? _token;
  final ApiService _api = ApiService();

  User? get user => _user;
  String? get token => _token;
  bool get isLoggedIn => _token != null;

  Future<bool> loginWithEmail(String email, String password) async {
    try {
      final res = await _api.post('/auth/login/email', {'email': email, 'password': password});
      _token = res['token'];
      _user = User.fromJson(res['user']);
      await _saveToken();
      notifyListeners();
      return true;
    } catch (e) {
      return false;
    }
  }

  Future<void> sendOtp(String mobile) async {
    await _api.post('/auth/login/mobile', {'mobile': mobile});
  }

  Future<bool> verifyOtp(String mobile, String otp) async {
    try {
      final res = await _api.post('/auth/login/mobile/verify', {'mobile': mobile, 'otp': otp});
      _token = res['token'];
      _user = User.fromJson(res['user']);
      await _saveToken();
      notifyListeners();
      return true;
    } catch (e) {
      return false;
    }
  }

  Future<void> _saveToken() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('token', _token!);
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('token');
    _token = null;
    _user = null;
    notifyListeners();
  }

  Future<void> loadUser() async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token');
    if (token != null) {
      _token = token;
      try {
        final res = await _api.get('/auth/me');
        _user = User.fromJson(res);
        notifyListeners();
      } catch (e) {
        await logout();
      }
    }
  }
}