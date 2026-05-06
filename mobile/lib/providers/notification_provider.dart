import 'package:flutter/material.dart';
import '../services/notification_service.dart';

class NotificationProvider extends ChangeNotifier {
  bool _isPermissionGranted = false;

  bool get isPermissionGranted => _isPermissionGranted;

  Future<void> requestPermission() async {
    _isPermissionGranted = await NotificationService.requestPermission();
    notifyListeners();
  }

  Future<void> showLocalNotification(String title, String body) async {
    await NotificationService.showNotification(title, body);
  }
}