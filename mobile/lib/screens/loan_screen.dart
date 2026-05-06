import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/loan_provider.dart';
import '../providers/auth_provider.dart';

class LoanScreen extends StatefulWidget {
  @override
  _LoanScreenState createState() => _LoanScreenState();
}

class _LoanScreenState extends State<LoanScreen> {
  final _amountController = TextEditingController();
  final _reasonController = TextEditingController();
  DateTime? _dueDate;
  List _loans = [];

  @override
  void initState() {
    super.initState();
    _loadLoans();
  }

  _loadLoans() async {
    final provider = LoanProvider();
    final loans = await provider.fetchLoans();
    setState(() => _loans = loans);
  }

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    final isAdmin = auth.user?.role == 'super_admin';
    return Scaffold(
      appBar: AppBar(title: Text('Loan / Advance')),
      body: ListView(
        padding: EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: EdgeInsets.all(16),
              child: Column(
                children: [
                  TextField(controller: _amountController, decoration: InputDecoration(labelText: 'Amount'), keyboardType: TextInputType.number),
                  TextField(controller: _reasonController, decoration: InputDecoration(labelText: 'Reason')),
                  ListTile(
                    title: Text(_dueDate == null ? 'Select Due Date' : 'Due: ${_dueDate!.toLocal().toString().split(' ')[0]}'),
                    trailing: Icon(Icons.calendar_today),
                    onTap: () async {
                      final date = await showDatePicker(context: context, initialDate: DateTime.now(), firstDate: DateTime.now(), lastDate: DateTime.now().add(Duration(days: 365)));
                      if (date != null) setState(() => _dueDate = date);
                    },
                  ),
                  ElevatedButton(
                    onPressed: () async {
                      final provider = LoanProvider();
                      await provider.takeLoan(double.parse(_amountController.text), _reasonController.text, _dueDate!.toIso8601String().split('T')[0]);
                      _amountController.clear();
                      _reasonController.clear();
                      _loadLoans();
                    },
                    child: Text('Request Loan'),
                  ),
                ],
              ),
            ),
          ),
          SizedBox(height: 20),
          Text('My Loans', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ..._loans.map((loan) => Card(
            child: ListTile(
              title: Text('Amount: ${loan['amount']} Tk'),
              subtitle: Text('Paid: ${loan['paidAmount']} Tk | Balance: ${loan['amount'] - loan['paidAmount']} Tk\nReason: ${loan['reason']} | Due: ${loan['dueDate']}'),
              trailing: isAdmin ? ElevatedButton(
                onPressed: () async {
                  final amt = await showDialog<double>(context: context, builder: (_) => AlertDialog(
                    title: Text('Receive Payment'),
                    content: TextField(decoration: InputDecoration(labelText: 'Amount'), keyboardType: TextInputType.number),
                    actions: [
                      TextButton(onPressed: () => Navigator.pop(context, null), child: Text('Cancel')),
                      TextButton(onPressed: () => Navigator.pop(context, double.tryParse((context as Element).findAncestorWidgetOfExactType<TextField>()?.controller?.text ?? '0') ?? 0), child: Text('OK')),
                    ],
                  ));
                  if (amt != null && amt > 0) {
                    final provider = LoanProvider();
                    await provider.payLoan(loan['id'], amt);
                    _loadLoans();
                  }
                },
                child: Text('Record Payment'),
              ) : null,
            ),
          )),
        ],
      ),
    );
  }
}