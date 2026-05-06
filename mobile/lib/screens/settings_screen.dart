import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../providers/theme_provider.dart';
import '../services/api_service.dart';

class SettingsScreen extends StatefulWidget {
  @override
  _SettingsScreenState createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  final _messNameController = TextEditingController();
  bool _isLoading = false;

  @override
  void initState() {
    super.initState();
    final auth = Provider.of<AuthProvider>(context, listen: false);
    _messNameController.text = auth.user?.messName ?? '';
  }

  Future<void> _updateMessName() async {
    setState(() => _isLoading = true);
    final api = ApiService();
    await api.put('/settings/mess-name', {'messName': _messNameController.text});
    setState(() => _isLoading = false);
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Mess name updated')));
  }

  Future<void> _logoutAll() async {
    final api = ApiService();
    await api.post('/settings/logout-all', {});
    final auth = Provider.of<AuthProvider>(context, listen: false);
    await auth.logout();
    Navigator.pushReplacementNamed(context, '/login');
  }

  @override
  Widget build(BuildContext context) {
    final theme = Provider.of<ThemeProvider>(context);
    final auth = Provider.of<AuthProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Settings')),
      body: ListView(
        padding: EdgeInsets.all(16),
        children: [
          SwitchListTile(
            title: Text('Dark Mode'),
            value: theme.mode == ThemeMode.dark,
            onChanged: (_) => theme.toggleTheme(),
          ),
          Divider(),
          ListTile(
            title: Text('Mess Name'),
            subtitle: TextField(controller: _messNameController, decoration: InputDecoration(hintText: 'Enter mess name')),
            trailing: _isLoading ? CircularProgressIndicator() : ElevatedButton(onPressed: _updateMessName, child: Text('Update')),
          ),
          Divider(),
          ListTile(
            title: Text('Language'),
            trailing: DropdownButton<String>(
              value: 'en',
              items: ['en', 'bn'].map((l) => DropdownMenuItem(value: l, child: Text(l == 'en' ? 'English' : 'বাংলা'))).toList(),
              onChanged: (v) async {
                final api = ApiService();
                await api.put('/settings/language', {'language': v});
              },
            ),
          ),
          Divider(),
          ListTile(
            title: Text('Logout from all devices'),
            subtitle: Text('This will invalidate all active sessions'),
            trailing: ElevatedButton(onPressed: _logoutAll, child: Text('Logout All'), style: ElevatedButton.styleFrom(backgroundColor: Colors.red)),
          ),
          if (auth.user?.role == 'super_admin') ...[
            Divider(),
            ListTile(
              title: Text('Guest Meal Configuration'),
              subtitle: Text('Set guest meal rate & limit'),
              trailing: ElevatedButton(
                onPressed: () => _showGuestConfigDialog(context),
                child: Text('Configure'),
              ),
            ),
          ],
        ],
      ),
    );
  }

  void _showGuestConfigDialog(BuildContext context) async {
    final api = ApiService();
    final current = await api.get('/settings/guest-config');
    final rateController = TextEditingController(text: current['guestMealRate']?.toString() ?? '');
    final limitController = TextEditingController(text: current['maxGuestPerMeal']?.toString() ?? '5');
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        title: Text('Guest Meal Settings'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(controller: rateController, decoration: InputDecoration(labelText: 'Guest Meal Rate (Tk)'), keyboardType: TextInputType.number),
            TextField(controller: limitController, decoration: InputDecoration(labelText: 'Max Guest per Meal'), keyboardType: TextInputType.number),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: Text('Cancel')),
          TextButton(
            onPressed: () async {
              await api.put('/settings/guest-config', {
                'guestMealRate': double.tryParse(rateController.text) ?? 0,
                'guestMealLimit': int.tryParse(limitController.text) ?? 5,
              });
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Guest config updated')));
            },
            child: Text('Save'),
          ),
        ],
      ),
    );
  }
}