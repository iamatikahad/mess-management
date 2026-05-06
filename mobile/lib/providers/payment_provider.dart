import '../services/api_service.dart';

class PaymentProvider {
  final ApiService _api = ApiService();

  Future<void> addPayment(double amount, String method, String transactionId) async {
    await _api.post('/payments', {'amount': amount, 'method': method, 'transactionId': transactionId});
  }

  Future<List> fetchHistory() async {
    final res = await _api.get('/payments/history');
    return List.from(res);
  }
}