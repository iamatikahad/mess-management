import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/meal_provider.dart';

class MealHistoryScreen extends StatefulWidget {
  @override
  _MealHistoryScreenState createState() => _MealHistoryScreenState();
}

class _MealHistoryScreenState extends State<MealHistoryScreen> {
  @override
  void initState() {
    super.initState();
    Provider.of<MealProvider>(context, listen: false).fetchHistory();
  }

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<MealProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Meal History')),
      body: provider.loading
          ? Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: provider.history.length,
              itemBuilder: (ctx, i) {
                final m = provider.history[i];
                return Card(
                  margin: EdgeInsets.all(8),
                  child: ListTile(
                    title: Text('${m['type']} - ${m['count']} meal'),
                    subtitle: Text('Date: ${m['date']} | Guest: ${m['guestCount']}'),
                    trailing: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        IconButton(icon: Icon(Icons.edit), onPressed: () => _editMeal(context, m)),
                        IconButton(icon: Icon(Icons.delete), onPressed: () => provider.deleteMeal(m['id'])),
                      ],
                    ),
                  ),
                );
              },
            ),
    );
  }

  void _editMeal(BuildContext context, Map meal) {
    // Show dialog to edit
  }
}