import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/chat.dart';

class ChatProvider extends ChangeNotifier {
  final ApiService _api = ApiService();
  List<ChatMessage> _messages = [];

  List<ChatMessage> get messages => _messages;

  Future<void> fetchMessages() async {
    final res = await _api.get('/chat');
    _messages = (res as List).map((e) => ChatMessage.fromJson(e)).toList();
    notifyListeners();
  }

  void addMessage(ChatMessage message) {
    _messages.insert(0, message);
    notifyListeners();
  }
}