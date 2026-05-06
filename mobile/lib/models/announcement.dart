class Announcement {
  final String id;
  final String messId;
  final String title;
  final String body;
  final String createdBy;
  final DateTime createdAt;

  Announcement({
    required this.id,
    required this.messId,
    required this.title,
    required this.body,
    required this.createdBy,
    required this.createdAt,
  });

  factory Announcement.fromJson(Map<String, dynamic> json) => Announcement(
    id: json['id'],
    messId: json['messId'],
    title: json['title'],
    body: json['body'],
    createdBy: json['createdBy'],
    createdAt: DateTime.parse(json['createdAt']),
  );
}