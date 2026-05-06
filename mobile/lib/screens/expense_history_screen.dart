import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/expense_provider.dart';

class ExpenseHistoryScreen extends StatefulWidget {
  @override
  _ExpenseHistoryScreenState createState() => _ExpenseHistoryScreenState();
}

class _ExpenseHistoryScreenState extends State<ExpenseHistoryScreen> {
  @override
  void initState() {
    super.initState();
    Provider.of<ExpenseProvider>(context, listen: false).fetchExpenses();
  }

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<ExpenseProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Expense History')),
      body: provider.loading
          ? Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: provider.expenses.length,
              itemBuilder: (ctx, i) {
                final e = provider.expenses[i];
                return Card(
                  margin: EdgeInsets.all(8),
                  child: ListTile(
                    title: Text(e['title']),
                    subtitle: Text('${e['category']} - ৳${e['amount']} - ${e['date']}'),
                    trailing: e['receiptImage'] != null ? Icon(Icons.image) : null,
                  ),
                );
              },
            ),
    );
  }
}