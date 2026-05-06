import 'package:flutter/material.dart';
import 'package:share_plus/share_plus.dart';
import 'package:path_provider/path_provider.dart';
import 'package:open_file/open_file.dart';
import '../services/api_service.dart';
import '../utils/pdf_generator.dart';

class ReportScreen extends StatefulWidget {
  @override
  _ReportScreenState createState() => _ReportScreenState();
}

class _ReportScreenState extends State<ReportScreen> {
  int _month = DateTime.now().month;
  int _year = DateTime.now().year;
  bool _loading = false;
  final ApiService _api = ApiService();

  Future<void> _downloadReport(String format) async {
    setState(() => _loading = true);
    try {
      final res = await _api.download('/reports/monthly?month=${_month-1}&year=$_year&format=$format', 'report.$format');
      final dir = await getTemporaryDirectory();
      final file = await File('${dir.path}/report.$format').writeAsBytes(res.data);
      await Share.shareXFiles([XFile(file.path)], text: 'Monthly Report');
    } catch (e) {}
    setState(() => _loading = false);
  }

  Future<void> _sharePDF() async {
    final pdfBytes = await generateReportPDF(_month, _year);
    final dir = await getTemporaryDirectory();
    final file = await File('${dir.path}/report.pdf').writeAsBytes(pdfBytes);
    await Share.shareXFiles([XFile(file.path)], text: 'Monthly Report');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Monthly Report')),
      body: Center(
        child: Padding(
          padding: EdgeInsets.all(16),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  DropdownButton<int>(value: _month, items: List.generate(12, (i) => DropdownMenuItem(value: i+1, child: Text('${i+1}'))), onChanged: (v) => setState(() => _month = v!)),
                  SizedBox(width: 20),
                  DropdownButton<int>(value: _year, items: [2023,2024,2025].map((y) => DropdownMenuItem(value: y, child: Text('$y'))).toList(), onChanged: (v) => setState(() => _year = v!)),
                ],
              ),
              SizedBox(height: 30),
              if (_loading) CircularProgressIndicator(),
              if (!_loading) Wrap(spacing: 20, children: [
                ElevatedButton(onPressed: () => _downloadReport('pdf'), child: Text('PDF')),
                ElevatedButton(onPressed: () => _downloadReport('xlsx'), child: Text('Excel')),
                ElevatedButton(onPressed: () => _downloadReport('csv'), child: Text('CSV')),
                ElevatedButton(onPressed: _sharePDF, child: Text('Share PDF')),
              ]),
            ],
          ),
        ),
      ),
    );
  }
}