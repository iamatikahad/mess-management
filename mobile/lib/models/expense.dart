class Expense {
  final String id;
  final String title;
  final double amount;
  final String category;
  final DateTime date;
  final String createdBy;
  final String? receiptImage;
  final bool isVerified;
  final String shareType;
  final double? sharedAmount;
  final Map<String, dynamic>? installment;
  final Map<String, dynamic>? recurring;

  Expense({
    required this.id,
    required this.title,
    required this.amount,
    required this.category,
    required this.date,
    required this.createdBy,
    this.receiptImage,
    required this.isVerified,
    required this.shareType,
    this.sharedAmount,
    this.installment,
    this.recurring,
  });

  factory Expense.fromJson(Map<String, dynamic> json) => Expense(
    id: json['id'],
    title: json['title'],
    amount: json['amount'].toDouble(),
    category: json['category'],
    date: DateTime.parse(json['date']),
    createdBy: json['createdBy'],
    receiptImage: json['receiptImage'],
    isVerified: json['isVerified'],
    shareType: json['shareType'],
    sharedAmount: json['sharedAmount']?.toDouble(),
    installment: json['installment'],
    recurring: json['recurring'],
  );
}