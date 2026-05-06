class Meal {
  final String id;
  final String userId;
  final DateTime date;
  final String type; // breakfast, lunch, dinner
  final double count;
  final int guestCount;
  final String? guestOf;
  final bool isOff;

  Meal({
    required this.id,
    required this.userId,
    required this.date,
    required this.type,
    required this.count,
    required this.guestCount,
    this.guestOf,
    required this.isOff,
  });

  factory Meal.fromJson(Map<String, dynamic> json) => Meal(
    id: json['id'],
    userId: json['userId'],
    date: DateTime.parse(json['date']),
    type: json['type'],
    count: json['count'].toDouble(),
    guestCount: json['guestCount'],
    guestOf: json['guestOf'],
    isOff: json['isOff'] ?? false,
  );
}