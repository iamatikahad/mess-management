import '../services/api_service.dart';

class LoanProvider {
  final ApiService _api = ApiService();

  Future<List> fetchLoans() async {
    final res = await _api.get('/loans');
    return List.from(res);
  }

  Future<void> takeLoan(double amount, String reason, String dueDate) async {
    await _api.post('/loans', {'amount': amount, 'reason': reason, 'dueDate': dueDate});
  }

  Future<void> payLoan(String loanId, double amount) async {
    await _api.post('/loans/pay/$loanId', {'amount': amount});
  }
}