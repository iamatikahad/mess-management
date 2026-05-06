class ChatMessage {
  final String id;
  final String messId;
  final String senderId;
  final String message;
  final DateTime timestamp;

  ChatMessage({
    required this.id,
    required this.messId,
    required this.senderId,
    required this.message,
    required this.timestamp,
  });

  factory ChatMessage.fromJson(Map<String, dynamic> json) => ChatMessage(
    id: json['id'],
    messId: json['messId'],
    senderId: json['senderId'],
    message: json['message'],
    timestamp: DateTime.parse(json['timestamp']),
  );
}