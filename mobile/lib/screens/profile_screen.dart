import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../services/api_service.dart';

class ProfileScreen extends StatefulWidget {
  @override
  _ProfileScreenState createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  final _nameController = TextEditingController();
  XFile? _profilePic;

  @override
  void initState() {
    super.initState();
    final auth = Provider.of<AuthProvider>(context, listen: false);
    _nameController.text = auth.user?.name ?? '';
  }

  Future<void> _updateProfile() async {
    final api = ApiService();
    if (_profilePic != null) {
      final formData = FormData();
      formData.files.add(MapEntry('pic', await MultipartFile.fromFile(_profilePic!.path)));
      await api.postMultipart('/auth/profile/pic', formData);
    }
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Profile updated')));
  }

  Future<void> _deleteAccount() async {
    final confirm = await showDialog<bool>(
      context: context,
      builder: (_) => AlertDialog(
        title: Text('Delete Account'),
        content: Text('Are you sure? This will send a request to admin.'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: Text('Cancel')),
          TextButton(onPressed: () => Navigator.pop(context, true), child: Text('Request Delete')),
        ],
      ),
    );
    if (confirm == true) {
      final api = ApiService();
      await api.delete('/account');
      final auth = Provider.of<AuthProvider>(context, listen: false);
      await auth.logout();
      Navigator.pushReplacementNamed(context, '/login');
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('My Profile')),
      body: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          children: [
            CircleAvatar(
              radius: 50,
              backgroundImage: auth.user?.profilePic != null ? NetworkImage(auth.user!.profilePic!) : null,
              child: auth.user?.profilePic == null ? Icon(Icons.person, size: 50) : null,
            ),
            SizedBox(height: 10),
            TextField(controller: _nameController, decoration: InputDecoration(labelText: 'Name')),
            SizedBox(height: 10),
            ElevatedButton(
              onPressed: () async {
                final picker = ImagePicker();
                final img = await picker.pickImage(source: ImageSource.gallery);
                setState(() => _profilePic = img);
              },
              child: Text('Change Profile Picture'),
            ),
            SizedBox(height: 20),
            ElevatedButton(onPressed: _updateProfile, child: Text('Update Profile')),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: _deleteAccount,
              style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
              child: Text('Request Account Deletion'),
            ),
          ],
        ),
      ),
    );
  }
}