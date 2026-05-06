class DashboardScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    return auth.user!.role == 'super_admin' ? SuperAdminDashboard() : MemberDashboard();
  }
}import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:syncfusion_flutter_charts/charts.dart';
import '../providers/auth_provider.dart';
import '../providers/dashboard_provider.dart';
import '../widgets/card_widget.dart';
import '../widgets/loading_widget.dart';

class DashboardScreen extends StatefulWidget {
  @override
  _DashboardScreenState createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      Provider.of<DashboardProvider>(context, listen: false).fetchDashboard();
    });
  }

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    final dashboard = Provider.of<DashboardProvider>(context);
    final isSuper = auth.user?.role == 'super_admin';

    if (dashboard.loading) return LoadingWidget();

    return Scaffold(
      appBar: AppBar(title: Text('Dashboard'), actions: [
        IconButton(icon: Icon(Icons.notifications), onPressed: () {}),
      ]),
      body: isSuper ? _buildSuperDashboard(dashboard) : _buildMemberDashboard(dashboard),
    );
  }

  Widget _buildSuperDashboard(DashboardProvider data) {
    return SingleChildScrollView(
      padding: EdgeInsets.all(16),
      child: Column(
        children: [
          Row(children: [
            Expanded(child: CardWidget(title: 'Members', value: '${data.totalMembers}', icon: Icons.people)),
            Expanded(child: CardWidget(title: 'Total Meals', value: '${data.totalMeals}', icon: Icons.restaurant)),
          ]),
          Row(children: [
            Expanded(child: CardWidget(title: 'Expense', value: '৳${data.totalExpense}', icon: Icons.money)),
            Expanded(child: CardWidget(title: 'Balance', value: '৳${data.totalBalance}', icon: Icons.account_balance_wallet)),
          ]),
          SizedBox(height: 20),
          Container(height: 250, child: SfCartesianChart(primaryXAxis: CategoryAxis(), series: <LineSeries<dynamic, String>>[LineSeries(dataSource: data.dailyExpense, xValueMapper: (d,_)=>d['date'], yValueMapper: (d,_)=>d['total'])], title: ChartTitle(text: 'Daily Expense'))),
          SizedBox(height: 20),
          Container(height: 250, child: SfCircularChart(series: <PieSeries<dynamic, String>>[PieSeries(dataSource: data.categoryWise, xValueMapper: (d,_)=>d['category'], yValueMapper: (d,_)=>d['total'], dataLabelSettings: DataLabelSettings(isVisible: true))])),
          SizedBox(height: 20),
          Container(
            padding: EdgeInsets.all(12),
            color: Colors.red.shade100,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Due Members', style: TextStyle(fontWeight: FontWeight.bold)),
              ...data.dueMembers.map((m) => Text('${m['name']}: ৳${m['balance']}')),
            ]),
          ),
        ],
      ),
    );
  }

  Widget _buildMemberDashboard(DashboardProvider data) {
    return SingleChildScrollView(
      padding: EdgeInsets.all(16),
      child: Column(
        children: [
          CardWidget(title: 'Your Balance', value: '৳${data.balance}', icon: Icons.wallet, color: data.balance >= 0 ? Colors.green : Colors.red),
          CardWidget(title: 'Total Meals', value: '${data.totalMeal}', icon: Icons.restaurant),
          CardWidget(title: 'Total Expense', value: '৳${data.totalExpense}', icon: Icons.trending_down),
          SizedBox(height: 20),
          Text('Last 7 Days', style: TextStyle(fontWeight: FontWeight.bold)),
          Container(height: 200, child: SfCartesianChart(primaryXAxis: CategoryAxis(), series: <LineSeries<dynamic, String>>[LineSeries(dataSource: data.weeklyExpense, xValueMapper: (d,_)=>d['date'], yValueMapper: (d,_)=>d['total'])])),
          SizedBox(height: 20),
          Container(
            padding: EdgeInsets.all(12),
            decoration: BoxDecoration(border: Border.all(), borderRadius: BorderRadius.circular(8)),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Announcements', style: TextStyle(fontWeight: FontWeight.bold)),
              ...data.announcements.map((a) => ListTile(title: Text(a['title']), subtitle: Text(a['body']))),
            ]),
          ),
        ],
      ),
    );
  }
}