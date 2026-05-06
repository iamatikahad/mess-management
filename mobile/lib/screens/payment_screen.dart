import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import '../providers/payment_provider.dart';

class PaymentScreen extends StatefulWidget {
  @override
  _PaymentScreenState createState() => _PaymentScreenState();
}

class _PaymentScreenState extends State<PaymentScreen> {
  final _formKey = GlobalKey<FormState>();
  final TextEditingController _amountController = TextEditingController();
  final TextEditingController _transactionIdController = TextEditingController();
  String _method = 'cash';
  late Future<List> _historyFuture;
  late PaymentProvider _paymentProvider;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _paymentProvider = Provider.of<PaymentProvider>(context, listen: false);
    _historyFuture = _paymentProvider.fetchHistory();
  }

  @override
  void dispose() {
    _amountController.dispose();
    _transactionIdController.dispose();
    super.dispose();
  }

  Future<void> _submitPayment() async {
    if (!_formKey.currentState!.validate()) return;

    final amount = double.parse(_amountController.text.trim());
    await _paymentProvider.addPayment(amount, _method, _transactionIdController.text.trim());

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Payment recorded successfully')),
    );

    setState(() {
      _historyFuture = _paymentProvider.fetchHistory();
      _amountController.clear();
      _transactionIdController.clear();
      _method = 'cash';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Make Payment')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              TextFormField(
                controller: _amountController,
                decoration: InputDecoration(labelText: 'Amount'),
                keyboardType: TextInputType.numberWithOptions(decimal: true),
                inputFormatters: [
                  FilteringTextInputFormatter.allow(RegExp(r'^\d+\.?\d{0,2}')),
                ],
                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Please enter an amount';
                  }
                  if (double.tryParse(value.trim()) == null) {
                    return 'Please enter a valid number';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              DropdownButtonFormField<String>(
                value: _method,
                decoration: InputDecoration(labelText: 'Payment Method'),
                items: ['cash', 'bKash', 'Nagad', 'rocket']
                    .map((method) => DropdownMenuItem(value: method, child: Text(method)))
                    .toList(),
                onChanged: (value) {
                  if (value != null) {
                    setState(() => _method = value);
                  }
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _transactionIdController,
                decoration: InputDecoration(labelText: 'Transaction ID (optional)'),
              ),
              const SizedBox(height: 20),
              ElevatedButton(
                onPressed: _submitPayment,
                child: const Text('Submit Payment'),
              ),
              const SizedBox(height: 20),
              Expanded(
                child: FutureBuilder<List>(
                  future: _historyFuture,
                  builder: (ctx, snapshot) {
                    if (snapshot.connectionState == ConnectionState.waiting) {
                      return const Center(child: CircularProgressIndicator());
                    }
                    if (snapshot.hasError) {
                      return const Center(child: Text('Failed to load payment history'));
                    }
                    final history = snapshot.data ?? [];
                    if (history.isEmpty) {
                      return const Center(child: Text('No payment history available'));
                    }
                    return ListView.builder(
                      itemCount: history.length,
                      itemBuilder: (ctx, i) {
                        final item = history[i] as Map<String, dynamic>;
                        return ListTile(
                          title: Text('${item['amount']} Tk'),
                          subtitle: Text('${item['method']} • ${item['date']}'),
                        );
                      },
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
