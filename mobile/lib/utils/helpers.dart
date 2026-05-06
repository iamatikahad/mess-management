import 'package:intl/intl.dart';

String formatCurrency(double amount) {
  return '৳${amount.toStringAsFixed(2)}';
}

String formatDate(DateTime date) {
  return DateFormat('dd MMM yyyy').format(date);
}

String getGreeting() {
  final hour = DateTime.now().hour;
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}