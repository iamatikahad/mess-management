import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:table_calendar/table_calendar.dart';
import '../providers/calendar_provider.dart';
import '../providers/auth_provider.dart';
import '../services/api_service.dart';

class CalendarScreen extends StatefulWidget {
  @override
  _CalendarScreenState createState() => _CalendarScreenState();
}

class _CalendarScreenState extends State<CalendarScreen> {
  DateTime _focusedDay = DateTime.now();
  DateTime _selectedDay = DateTime.now();
  List _events = [];
  final _titleController = TextEditingController();
  String _type = 'market';
  String? _assignedTo;
  List _members = [];

  @override
  void initState() {
    super.initState();
    _loadEvents();
    _loadMembers();
  }

  _loadEvents() async {
    final provider = CalendarProvider();
    final start = DateTime(_focusedDay.year, _focusedDay.month, 1).toIso8601String().split('T')[0];
    final end = DateTime(_focusedDay.year, _focusedDay.month + 1, 0).toIso8601String().split('T')[0];
    final events = await provider.fetchEvents(start, end);
    setState(() => _events = events);
  }

  _loadMembers() async {
    final api = ApiService();
    final res = await api.get('/users/members');
    setState(() => _members = List.from(res));
  }

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    final isAdmin = auth.user?.role == 'super_admin';
    return Scaffold(
      appBar: AppBar(title: Text('Mess Calendar')),
      body: Column(
        children: [
          TableCalendar(
            focusedDay: _focusedDay,
            firstDay: DateTime(2020),
            lastDay: DateTime(2030),
            selectedDayPredicate: (day) => isSameDay(_selectedDay, day),
            onDaySelected: (selected, focused) {
              setState(() {
                _selectedDay = selected;
                _focusedDay = focused;
              });
            },
            onPageChanged: (focused) {
              _focusedDay = focused;
              _loadEvents();
            },
            eventLoader: (day) => _events.where((e) => e['date'] == day.toIso8601String().split('T')[0]).toList(),
          ),
          if (isAdmin)
            Padding(
              padding: EdgeInsets.all(16),
              child: Card(
                child: Padding(
                  padding: EdgeInsets.all(12),
                  child: Column(
                    children: [
                      TextField(controller: _titleController, decoration: InputDecoration(labelText: 'Event Title')),
                      DropdownButtonFormField(value: _type, items: ['market','cooking','special'].map((t) => DropdownMenuItem(value: t, child: Text(t))).toList(), onChanged: (v) => _type = v!),
                      DropdownButtonFormField(value: _assignedTo, items: [DropdownMenuItem(value: null, child: Text('Assign to...')), ..._members.map((m) => DropdownMenuItem(value: m['id'], child: Text(m['name'])))], onChanged: (v) => _assignedTo = v),
                      ElevatedButton(
                        onPressed: () {
                          final provider = CalendarProvider();
                          provider.addEvent(_titleController.text, _type, _assignedTo ?? '', _selectedDay.toIso8601String().split('T')[0]);
                          _titleController.clear();
                          _loadEvents();
                        },
                        child: Text('Add Event'),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          Expanded(
            child: ListView.builder(
              itemCount: _events.length,
              itemBuilder: (ctx, i) {
                final e = _events[i];
                return ListTile(
                  leading: Icon(e['type'] == 'market' ? Icons.shopping_cart : e['type'] == 'cooking' ? Icons.kitchen : Icons.star),
                  title: Text(e['title']),
                  subtitle: Text('${e['date']} - Assigned to: ${e['assignedTo'] ?? 'Anyone'}'),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}