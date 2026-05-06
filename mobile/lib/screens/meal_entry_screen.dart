import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/meal_provider.dart';
import 'bulk_meal_screen.dart';

class MealEntryScreen extends StatefulWidget {
  @override
  _MealEntryScreenState createState() => _MealEntryScreenState();
}

class _MealEntryScreenState extends State<MealEntryScreen> {
  DateTime _selectedDate = DateTime.now();
  double _breakfast = 0;
  double _lunch = 0;
  double _dinner = 0;
  int _guestCount = 0;
  bool _mealOff = false;
  String _mealOffReason = '';

  @override
  Widget build(BuildContext context) {
    final mealProvider = Provider.of<MealProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Meal Entry')),
      body: SingleChildScrollView(
        padding: EdgeInsets.all(16),
        child: Column(
          children: [
            ListTile(
              title: Text('Date'),
              trailing: Text(_selectedDate.toString().split(' ')[0]),
              onTap: () async {
                final date = await showDatePicker(context: context, initialDate: _selectedDate, firstDate: DateTime(2020), lastDate: DateTime(2030));
                if (date != null) setState(() => _selectedDate = date);
              },
            ),
            _buildMealRow('Breakfast', _breakfast, (v) => setState(() => _breakfast = v)),
            _buildMealRow('Lunch', _lunch, (v) => setState(() => _lunch = v)),
            _buildMealRow('Dinner', _dinner, (v) => setState(() => _dinner = v)),
            TextField(
              decoration: InputDecoration(labelText: 'Guest Count'),
              keyboardType: TextInputType.number,
              onChanged: (v) => setState(() => _guestCount = int.tryParse(v) ?? 0),
            ),
            SwitchListTile(
              title: Text('Meal Off'),
              value: _mealOff,
              onChanged: (v) => setState(() => _mealOff = v),
            ),
            if (_mealOff)
              TextField(
                decoration: InputDecoration(labelText: 'Reason'),
                onChanged: (v) => _mealOffReason = v,
              ),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: () async {
                await mealProvider.addMeal(_selectedDate, _breakfast, _lunch, _dinner, _guestCount, _mealOff ? _mealOffReason : null);
                ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Meal saved')));
                setState(() { _breakfast = 0; _lunch = 0; _dinner = 0; _guestCount = 0; _mealOff = false; });
              },
              child: Text('Save Meal'),
            ),
            TextButton(
              onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => BulkMealScreen())),
              child: Text('Bulk Entry'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMealRow(String label, double value, Function(double) onChanged) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label),
        Row(
          children: [
            IconButton(icon: Icon(Icons.remove), onPressed: () => onChanged((value - 0.5).clamp(0, 100))),
            Text('$value'),
            IconButton(icon: Icon(Icons.add), onPressed: () => onChanged(value + 0.5)),
          ],
        ),
      ],
    );
  }
}