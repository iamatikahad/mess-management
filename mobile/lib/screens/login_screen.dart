import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import 'otp_screen.dart';

class LoginScreen extends StatefulWidget {
  @override
  _LoginScreenState createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  bool _isEmailMode = true;
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();
  final TextEditingController _mobileController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Mess Manager Login')),
      body: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            ToggleButtons(
              isSelected: [_isEmailMode, !_isEmailMode],
              onPressed: (index) {
                setState(() {
                  _isEmailMode = index == 0;
                });
              },
              children: [Text('Email'), Text('Mobile')],
            ),
            SizedBox(height: 30),
            if (_isEmailMode) ...[
              TextField(controller: _emailController, decoration: InputDecoration(labelText: 'Email')),
              SizedBox(height: 10),
              TextField(controller: _passwordController, decoration: InputDecoration(labelText: 'Password'), obscureText: true),
              SizedBox(height: 20),
              ElevatedButton(
                onPressed: () async {
                  bool success = await auth.loginWithEmail(_emailController.text, _passwordController.text);
                  if (success) Navigator.pushReplacementNamed(context, '/dashboard');
                },
                child: Text('Login'),
              ),
            ] else ...[
              TextField(controller: _mobileController, decoration: InputDecoration(labelText: 'Mobile Number')),
              SizedBox(height: 20),
              ElevatedButton(
                onPressed: () async {
                  await auth.sendOtp(_mobileController.text);
                  Navigator.push(context, MaterialPageRoute(builder: (_) => OtpScreen(mobile: _mobileController.text)));
                },
                child: Text('Send OTP'),
              ),
            ],
          ],
        ),
      ),
    );
  }
}