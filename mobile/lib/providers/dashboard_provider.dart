import 'package:flutter/material.dart';
import '../services/api_service.dart';

class DashboardProvider extends ChangeNotifier {
  final ApiService _api = ApiService();
  bool loading = true;

  // Super admin
  int totalMembers = 0;
  int totalMeals = 0;
  double totalExpense = 0;
  double totalBalance = 0;
  List dailyExpense = [];
  List categoryWise = [];
  List dueMembers = [];

  // Member
  double balance = 0;
  double totalMeal = 0;
  double totalExpenseMember = 0;
  List weeklyExpense = [];
  List announcements = [];

  Future<void> fetchDashboard() async {
    loading = true;
    notifyListeners();
    try {
      final res = await _api.get('/dashboard/member');
      // Actually we need to differentiate based on role, but API already gives member data
      // To support both, we'll check if res contains totalMembers etc.
      if (res.containsKey('totalMembers')) {
        totalMembers = res['totalMembers'];
        totalMeals = res['totalMeals'];
        totalExpense = res['totalExpense']?.toDouble() ?? 0;
        totalBalance = res['totalBalance']?.toDouble() ?? 0;
        dailyExpense = List.from(res['dailyExpense'] ?? []);
        categoryWise = List.from(res['categoryWise'] ?? []);
        dueMembers = List.from(res['dueMembers'] ?? []);
      } else {
        balance = res['balance']?.toDouble() ?? 0;
        totalMeal = res['totalMeal']?.toDouble() ?? 0;
        totalExpenseMember = res['totalExpense']?.toDouble() ?? 0;
        weeklyExpense = List.from(res['weeklyExpense'] ?? []);
        announcements = List.from(res['announcements'] ?? []);
      }
    } catch (e) {}
    loading = false;
    notifyListeners();
  }
}