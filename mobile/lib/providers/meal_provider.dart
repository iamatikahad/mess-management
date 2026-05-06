import 'package:flutter/material.dart';
import '../services/api_service.dart';

class MealProvider extends ChangeNotifier {
  final ApiService _api = ApiService();

  Future<void> addMeal(DateTime date, double breakfast, double lunch, double dinner, int guestCount, String? mealOffReason) async {
    final entries = [
      {'date': date.toIso8601String().split('T')[0], 'breakfast': breakfast, 'lunch': 0, 'dinner': 0, 'guestCount': 0},
      {'date': date.toIso8601String().split('T')[0], 'breakfast': 0, 'lunch': lunch, 'dinner': 0, 'guestCount': 0},
      {'date': date.toIso8601String().split('T')[0], 'breakfast': 0, 'lunch': 0, 'dinner': dinner, 'guestCount': guestCount},
    ].where((e) => e['breakfast'] > 0 || e['lunch'] > 0 || e['dinner'] > 0).toList();
    await _api.post('/meals/bulk', {'entries': entries});
    if (mealOffReason != null) {
      await _api.post('/meals/meal-off', {'isOff': true, 'reason': mealOffReason});
    }
  }

  Future<void> addBulkMeals(List<Map<String, dynamic>> entries) async {
    await _api.post('/meals/bulk', {'entries': entries});
  }
}