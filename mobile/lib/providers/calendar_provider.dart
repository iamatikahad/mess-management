import '../services/api_service.dart';

class CalendarProvider {
  final ApiService _api = ApiService();

  Future<List> fetchEvents(String start, String end) async {
    final res = await _api.get('/calendar?start=$start&end=$end');
    return List.from(res);
  }

  Future<void> addEvent(String title, String type, String assignedTo, String date) async {
    await _api.post('/calendar', {'title': title, 'type': type, 'assignedTo': assignedTo, 'date': date});
  }
}