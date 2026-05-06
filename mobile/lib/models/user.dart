class User {
  final String id;
  final String name;
  final String email;
  final String mobile;
  final String role;
  final String messId;
  final String messName;
  final double balance;
  final String? profilePic;
  final String? messLogo;

  User({
    required this.id,
    required this.name,
    required this.email,
    required this.mobile,
    required this.role,
    required this.messId,
    required this.messName,
    required this.balance,
    this.profilePic,
    this.messLogo,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      name: json['name'],
      email: json['email'] ?? '',
      mobile: json['mobile'],
      role: json['role'],
      messId: json['messId'],
      messName: json['messName'] ?? 'House-12',
      balance: (json['balance'] ?? 0).toDouble(),
      profilePic: json['profilePic'],
      messLogo: json['messLogo'],
    );
  }
}