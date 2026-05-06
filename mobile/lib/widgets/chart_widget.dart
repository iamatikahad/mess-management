import 'package:flutter/material.dart';
import 'package:syncfusion_flutter_charts/charts.dart';

class LineChartWidget extends StatelessWidget {
  final List<Map<String, dynamic>> data;
  final String xField;
  final String yField;
  final String title;

  const LineChartWidget({required this.data, required this.xField, required this.yField, required this.title});

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 250,
      child: Column(
        children: [
          Text(title, style: TextStyle(fontWeight: FontWeight.bold)),
          Expanded(
            child: SfCartesianChart(
              primaryXAxis: CategoryAxis(),
              series: [LineSeries<Map<String, dynamic>, String>(
                dataSource: data,
                xValueMapper: (d, _) => d[xField].toString(),
                yValueMapper: (d, _) => double.tryParse(d[yField].toString()) ?? 0,
              )],
            ),
          ),
        ],
      ),
    );
  }
}

class PieChartWidget extends StatelessWidget {
  final List<Map<String, dynamic>> data;
  final String xField;
  final String yField;

  const PieChartWidget({required this.data, required this.xField, required this.yField});

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 250,
      child: SfCircularChart(
        series: [PieSeries<Map<String, dynamic>, String>(
          dataSource: data,
          xValueMapper: (d, _) => d[xField].toString(),
          yValueMapper: (d, _) => double.tryParse(d[yField].toString()) ?? 0,
          dataLabelSettings: DataLabelSettings(isVisible: true),
        )],
      ),
    );
  }
}