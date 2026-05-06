class MonthlyReport {
  final double mealRate;
  final double totalMeals;
  final double totalExpense;
  final List<MemberReport> members;

  MonthlyReport({
    required this.mealRate,
    required this.totalMeals,
    required this.totalExpense,
    required this.members,
  });

  factory MonthlyReport.fromJson(Map<String, dynamic> json) => MonthlyReport(
    mealRate: json['mealRate'].toDouble(),
    totalMeals: json['totalMeals'].toDouble(),
    totalExpense: json['totalExpense'].toDouble(),
    members: (json['reportData'] as List).map((e) => MemberReport.fromJson(e)).toList(),
  );
}

class MemberReport {
  final String name;
  final double meals;
  final double mealCost;
  final double bazarCost;
  final double guestMeals;
  final double guestCost;
  final double totalCost;
  final double paid;
  final double balance;

  MemberReport({
    required this.name,
    required this.meals,
    required this.mealCost,
    required this.bazarCost,
    required this.guestMeals,
    required this.guestCost,
    required this.totalCost,
    required this.paid,
    required this.balance,
  });

  factory MemberReport.fromJson(Map<String, dynamic> json) => MemberReport(
    name: json['name'],
    meals: json['meals']?.toDouble() ?? 0,
    mealCost: json['mealCost']?.toDouble() ?? 0,
    bazarCost: json['bazarCost']?.toDouble() ?? 0,
    guestMeals: json['guestMeals']?.toDouble() ?? 0,
    guestCost: json['guestCost']?.toDouble() ?? 0,
    totalCost: json['totalCost']?.toDouble() ?? 0,
    paid: json['paid']?.toDouble() ?? 0,
    balance: json['balance']?.toDouble() ?? 0,
  );
}