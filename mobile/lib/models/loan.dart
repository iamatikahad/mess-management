class Loan {
  final String id;
  final String userId;
  final double amount;
  final double paidAmount;
  final String reason;
  final DateTime takenDate;
  final DateTime? dueDate;

  Loan({
    required this.id,
    required this.userId,
    required this.amount,
    required this.paidAmount,
    required this.reason,
    required this.takenDate,
    this.dueDate,
  });

  factory Loan.fromJson(Map<String, dynamic> json) => Loan(
    id: json['id'],
    userId: json['userId'],
    amount: json['amount'].toDouble(),
    paidAmount: json['paidAmount'].toDouble(),
    reason: json['reason'],
    takenDate: DateTime.parse(json['takenDate']),
    dueDate: json['dueDate'] != null ? DateTime.parse(json['dueDate']) : null,
  );
}