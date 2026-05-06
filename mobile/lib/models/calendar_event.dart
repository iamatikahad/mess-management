class CalendarEvent {
  final String id;
  final String messId;
  final String title;
  final String type; // market, cooking, special
  final String? assignedTo;
  final DateTime date;
  final String? note;

  CalendarEvent({
    required this.id,
    required this.messId,
    required this.title,
    required this.type,
    this.assignedTo,
    required this.date,
    this.note,
  });

  factory CalendarEvent.fromJson(Map<String, dynamic> json) => CalendarEvent(
    id: json['id'],
    messId: json['messId'],
    title: json['title'],
    type: json['type'],
    assignedTo: json['assignedTo'],
    date: DateTime.parse(json['date']),
    note: json['note'],
  );
}