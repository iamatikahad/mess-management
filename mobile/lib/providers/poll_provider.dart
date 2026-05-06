import 'package:flutter/material.dart';
import '../services/api_service.dart';

class PollProvider extends ChangeNotifier {
  final ApiService _api = ApiService();
  List _polls = [];

  Future<List> fetchPolls() async {
    final res = await _api.get('/polls');
    _polls = List.from(res);
    return _polls;
  }

  Future<void> createPoll(String question, List<String> options, String expiresAt) async {
    await _api.post('/polls', {
      'question': question,
      'options': options.map((o) => {'text': o, 'votes': []}).toList(),
      'expiresAt': expiresAt,
    });
    notifyListeners();
  }

  Future<void> vote(String pollId, String optionText) async {
    await _api.post('/polls/vote/$pollId', {'option': optionText});
    await fetchPolls();
    notifyListeners();
  }
}