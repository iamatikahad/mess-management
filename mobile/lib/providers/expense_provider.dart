import 'package:flutter/material.dart';
import 'dart:io';
import '../services/api_service.dart';

class ExpenseProvider extends ChangeNotifier {
  final ApiService _api = ApiService();
  List<dynamic> _expenses = [];
  bool _loading = false;

  List<dynamic> get expenses => _expenses;
  bool get loading => _loading;

  Future<void> fetchExpenses({String? category, int? month, int? year}) async {
    _loading = true;
    notifyListeners();
    var query = '';
    if (category != null) query += '&category=$category';
    if (month != null && year != null) query += '&month=$month&year=$year';
    final res = await _api.get('/expenses$query');
    _expenses = List.from(res);
    _loading = false;
    notifyListeners();
  }

  Future<void> addExpense({
    required String title,
    required double amount,
    required String category,
    required String shareType,
    required List<String> sharedWith,
    required int installments,
    required bool isRecurring,
    File? receipt,
  }) async {
    final data = {
      'title': title,
      'amount': amount.toString(),
      'category': category,
      'shareType': shareType,
      'installment': installments > 1 ? '{"total":$installments,"paid":0}' : 'null',
      'recurring': isRecurring ? '{"isRecurring":true,"interval":"monthly"}' : 'null',
    };
    if (shareType == 'manual') {
      data['shareWith'] = sharedWith.join(',');
    }
    await _api.postMultipart('/expenses', data, receipt);
    await fetchExpenses();
  }
}