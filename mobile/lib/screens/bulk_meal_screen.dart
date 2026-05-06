import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/meal_provider.dart';

class BulkMealScreen extends StatefulWidget {
  @override
  _BulkMealScreenState createState() => _BulkMealScreenState();
}

class _BulkMealScreenState extends State<BulkMealScreen> {
  List<Map<String, dynamic>> entries = [];

  void _addEntry() {
    setState(() {
      entries.add({
        'date': DateTime.now().toString().split(' ')[0],
        'breakfast': 0,
        'lunch': 0,
        'dinner': 0,
        'guestCount': 0,
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    final mealProvider = Provider.of<MealProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Bulk Meal Entry')),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              itemCount: entries.length,
              itemBuilder: (ctx, i) {
                final e = entries[i];
                return Card(
                  margin: EdgeInsets.all(8),
                  child: Padding(
                    padding: EdgeInsets.all(8),
                    child: Column(
                      children: [
                        TextField(
                          decoration: InputDecoration(labelText: 'Date'),
                          controller: TextEditingController(text: e['date']),
                          onChanged: (v) => e['date'] = v,
                        ),
                        _buildBulkRow('Breakfast', e, 'breakfast'),
                        _buildBulkRow('Lunch', e, 'lunch'),
                        _buildBulkRow('Dinner', e, 'dinner'),
                        TextField(
                          decoration: InputDecoration(labelText: 'Guest Count'),
                          keyboardType: TextInputType.number,
                          onChanged: (v) => e['guestCount'] = int.tryParse(v) ?? 0,
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
          ElevatedButton(onPressed: _addEntry, child: Text('+ Add Day')),
          ElevatedButton(
            onPressed: () async {
              await mealProvider.addBulkMeals(entries);
              Navigator.pop(context);
            },
            child: Text('Save All'),
          ),
        ],
      ),
    );
  }

  Widget _buildBulkRow(String label, Map e, String key) {
    return Row(
      children: [
        Text(label),
        IconButton(icon: Icon(Icons.remove), onPressed: () => setState(() { e[key] = (e[key] - 0.5).clamp(0, 100); })),
        Text('${e[key]}'),
        IconButton(icon: Icon(Icons.add), onPressed: () => setState(() { e[key] = e[key] + 0.5; })),
      ],
    );
  }
}