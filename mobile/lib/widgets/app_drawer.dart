import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
class AppDrawer extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    return Drawer(
      child: ListView(
        children: [
          DrawerHeader(child: Text(auth.user?.name ?? 'User'), decoration: BoxDecoration(color: Colors.blue)),
          ListTile(leading: Icon(Icons.home), title: Text('Dashboard'), onTap: () => Navigator.pushReplacementNamed(context, '/dashboard')),
          ListTile(leading: Icon(Icons.restaurant), title: Text('Meal Entry'), onTap: () => Navigator.pushReplacementNamed(context, '/meal')),
          ListTile(leading: Icon(Icons.receipt), title: Text('Expense'), onTap: () => Navigator.pushReplacementNamed(context, '/expense')),
          ListTile(leading: Icon(Icons.payment), title: Text('Payment'), onTap: () => Navigator.pushReplacementNamed(context, '/payment')),
          ListTile(leading: Icon(Icons.bar_chart), title: Text('Report'), onTap: () => Navigator.pushReplacementNamed(context, '/report')),
          ListTile(leading: Icon(Icons.chat), title: Text('Chat'), onTap: () => Navigator.pushReplacementNamed(context, '/chat')),
          ListTile(leading: Icon(Icons.poll), title: Text('Poll'), onTap: () => Navigator.pushReplacementNamed(context, '/poll')),
          ListTile(leading: Icon(Icons.calendar_today), title: Text('Calendar'), onTap: () => Navigator.pushReplacementNamed(context, '/calendar')),
          ListTile(leading: Icon(Icons.loan), title: Text('Loan'), onTap: () => Navigator.pushReplacementNamed(context, '/loan')),
          ListTile(leading: Icon(Icons.mic), title: Text('Voice'), onTap: () => Navigator.pushReplacementNamed(context, '/voice')),
          ListTile(leading: Icon(Icons.qr_code_scanner), title: Text('Barcode'), onTap: () => Navigator.pushReplacementNamed(context, '/barcode')),
          ListTile(leading: Icon(Icons.settings), title: Text('Settings'), onTap: () => Navigator.pushReplacementNamed(context, '/settings')),
          ListTile(leading: Icon(Icons.person), title: Text('Profile'), onTap: () => Navigator.pushReplacementNamed(context, '/profile')),
          ListTile(leading: Icon(Icons.logout), title: Text('Logout'), onTap: () => auth.logout()),
        ],
      ),
    );
  }
}