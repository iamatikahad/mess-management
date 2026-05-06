import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';
import '../providers/expense_provider.dart';
import '../services/api_service.dart';

class ExpenseScreen extends StatefulWidget {
  @override
  _ExpenseScreenState createState() => _ExpenseScreenState();
}

class _ExpenseScreenState extends State<ExpenseScreen> {
  final _formKey = GlobalKey<FormState>();
  String _title = '';
  String _amount = '';
  String _category = 'bazar';
  String _shareType = 'auto';
  List<String> _sharedWith = [];
  int _installments = 1;
  bool _isRecurring = false;
  XFile? _receipt;
  List<Map<String, dynamic>> _members = [];

  @override
  void initState() {
    super.initState();
    _loadMembers();
  }

  _loadMembers() async {
    final api = ApiService();
    final res = await api.get('/users/members');
    setState(() {
      _members = List.from(res);
    });
  }

  Future<void> _pickImage() async {
    final picker = ImagePicker();
    final image = await picker.pickImage(source: ImageSource.gallery);
    setState(() => _receipt = image);
  }

  @override
  Widget build(BuildContext context) {
    final expenseProvider = Provider.of<ExpenseProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Add Expense')),
      body: SingleChildScrollView(
        padding: EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(decoration: InputDecoration(labelText: 'Title'), onChanged: (v) => _title = v),
              TextFormField(decoration: InputDecoration(labelText: 'Amount'), keyboardType: TextInputType.number, onChanged: (v) => _amount = v),
              DropdownButtonFormField(value: _category, items: ['bazar','electricity','gas','water','rent','internet','other'].map((c) => DropdownMenuItem(value: c, child: Text(c))).toList(), onChanged: (v) => _category = v!),
              DropdownButtonFormField(value: _shareType, items: ['auto','manual'].map((s) => DropdownMenuItem(value: s, child: Text(s))).toList(), onChanged: (v) => _shareType = v!),
              if (_shareType == 'manual')
                Container(height: 100, child: ListView.builder(scrollDirection: Axis.horizontal, itemCount: _members.length, itemBuilder: (ctx,i) => FilterChip(label: Text(_members[i]['name']), selected: _sharedWith.contains(_members[i]['id']), onSelected: (sel) { setState(() { if(sel) _sharedWith.add(_members[i]['id']); else _sharedWith.remove(_members[i]['id']); }); }))),
              TextFormField(decoration: InputDecoration(labelText: 'Installments'), initialValue: '1', keyboardType: TextInputType.number, onChanged: (v) => _installments = int.tryParse(v) ?? 1),
              SwitchListTile(title: Text('Recurring Bill'), value: _isRecurring, onChanged: (v) => setState(() => _isRecurring = v)),
              ListTile(title: Text('Receipt'), trailing: Icon(Icons.attach_file), onTap: _pickImage),
              if (_receipt != null) Text(_receipt!.name),
              ElevatedButton(
                onPressed: () async {
                  if (_formKey.currentState!.validate()) {
                    await expenseProvider.addExpense(
                      title: _title,
                      amount: double.parse(_amount),
                      category: _category,
                      shareType: _shareType,
                      sharedWith: _sharedWith,
                      installments: _installments,
                      isRecurring: _isRecurring,
                      receipt: _receipt,
                    );
                    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Expense added')));
                    Navigator.pop(context);
                  }
                },
                child: Text('Save Expense'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}