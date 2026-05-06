import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/poll_provider.dart';
import '../providers/auth_provider.dart';

class PollScreen extends StatefulWidget {
  @override
  _PollScreenState createState() => _PollScreenState();
}

class _PollScreenState extends State<PollScreen> {
  final TextEditingController _questionController = TextEditingController();
  final List<TextEditingController> _optionControllers = [TextEditingController(), TextEditingController()];
  DateTime? _expiryDate;

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<PollProvider>(context);
    final auth = Provider.of<AuthProvider>(context);
    final isAdmin = auth.user?.role == 'super_admin';

    return Scaffold(
      appBar: AppBar(title: Text('Polls & Votes')),
      body: Column(
        children: [
          if (isAdmin) ...[
            Padding(
              padding: EdgeInsets.all(16),
              child: Card(
                child: Padding(
                  padding: EdgeInsets.all(16),
                  child: Column(
                    children: [
                      TextField(controller: _questionController, decoration: InputDecoration(labelText: 'Question')),
                      ..._optionControllers.map((c) => TextField(controller: c, decoration: InputDecoration(labelText: 'Option'))),
                      ListTile(
                        title: Text(_expiryDate == null ? 'Set Expiry' : 'Expiry: ${_expiryDate!.toLocal().toString().split(' ')[0]}'),
                        trailing: Icon(Icons.calendar_today),
                        onTap: () async {
                          final date = await showDatePicker(context: context, initialDate: DateTime.now(), firstDate: DateTime.now(), lastDate: DateTime.now().add(Duration(days: 30)));
                          if (date != null) {
                            setState(() => _expiryDate = date);
                          }
                        },
                      ),
                      ElevatedButton(
                        onPressed: () {
                          provider.createPoll(
                            _questionController.text,
                            _optionControllers.map((c) => c.text).where((t) => t.isNotEmpty).toList(),
                            _expiryDate?.toIso8601String() ?? '',
                          );
                          _questionController.clear();
                          for (var c in _optionControllers) c.clear();
                          setState(() => _expiryDate = null);
                        },
                        child: Text('Create Poll'),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ],
          Expanded(
            child: FutureBuilder(
              future: provider.fetchPolls(),
              builder: (ctx, snapshot) {
                if (!snapshot.hasData) return Center(child: CircularProgressIndicator());
                final polls = snapshot.data as List;
                if (polls.isEmpty) return Center(child: Text('No active polls'));
                return ListView.builder(
                  itemCount: polls.length,
                  itemBuilder: (ctx, i) {
                    final p = polls[i];
                    return Card(
                      margin: EdgeInsets.all(8),
                      child: ExpansionTile(
                        title: Text(p['question']),
                        subtitle: Text('Expires: ${p['expiresAt']?.toString().split('T')[0] ?? 'Never'}'),
                        children: [
                          ...(p['options'] as List).map<Widget>((opt) => ListTile(
                            title: Text('${opt['text']} (${opt['votes'].length} votes)'),
                            trailing: ElevatedButton(
                              onPressed: () => provider.vote(p['id'], opt['text']),
                              child: Text('Vote'),
                            ),
                          )),
                        ],
                      ),
                    );
                  },
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}