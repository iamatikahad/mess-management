class PollOption {
  final String text;
  final List<String> votes;
  PollOption({required this.text, required this.votes});
  factory PollOption.fromJson(Map<String, dynamic> json) => PollOption(text: json['text'], votes: List<String>.from(json['votes']));
}

class Poll {
  final String id;
  final String messId;
  final String question;
  final List<PollOption> options;
  final String createdBy;
  final DateTime? expiresAt;
  final bool isActive;

  Poll({
    required this.id,
    required this.messId,
    required this.question,
    required this.options,
    required this.createdBy,
    this.expiresAt,
    required this.isActive,
  });

  factory Poll.fromJson(Map<String, dynamic> json) => Poll(
    id: json['id'],
    messId: json['messId'],
    question: json['question'],
    options: (json['options'] as List).map((e) => PollOption.fromJson(e)).toList(),
    createdBy: json['createdBy'],
    expiresAt: json['expiresAt'] != null ? DateTime.parse(json['expiresAt']) : null,
    isActive: json['isActive'],
  );
}