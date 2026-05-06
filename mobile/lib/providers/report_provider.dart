import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/report.dart';

class ReportProvider extends ChangeNotifier {
  final ApiService _api = ApiService();
  MonthlyReport? _report;
  bool _loading = false;

  MonthlyReport? get report => _report;
  bool get loading => _loading;

  Future<void> generateReport(int month, int year) async {
    _loading = true;
    notifyListeners();
    try {
      final res = await _api.get('/reports/monthly?month=${month-1}&year=$year');
      _report = MonthlyReport.fromJson(res);
    } catch (e) {}
    _loading = false;
    notifyListeners();
  }
}