class Payment {
  final String id;
  final double amount;
  final String method;
  final String? transactionId;
  final DateTime date;
  final String? receiptUrl;

  Payment({
    required this.id,
    required this.amount,
    required this.method,
    this.transactionId,
    required this.date,
    this.receiptUrl,
  });

  factory Payment.fromJson(Map<String, dynamic> json) => Payment(
    id: json['id'],
    amount: json['amount'].toDouble(),
    method: json['method'],
    transactionId: json['transactionId'],
    date: DateTime.parse(json['date']),
    receiptUrl: json['receiptUrl'],
  );
}