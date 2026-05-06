import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';

class OtpScreen extends StatelessWidget {
  final String mobile;
  OtpScreen({required this.mobile});
  final TextEditingController _otpController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Verify OTP')),
      body: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('OTP sent to $mobile'),
            SizedBox(height: 20),
            TextField(controller: _otpController, decoration: InputDecoration(labelText: 'OTP'), keyboardType: TextInputType.number),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: () async {
                bool success = await auth.verifyOtp(mobile, _otpController.text);
                if (success) Navigator.pushReplacementNamed(context, '/dashboard');
              },
              child: Text('Verify'),
            ),
          ],
        ),
      ),
    );
  }
}