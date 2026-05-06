import 'package:pdf/pdf.dart';
import 'package:pdf/widgets.dart' as pw;
import 'package:intl/intl.dart';

Future<Uint8List> generateReportPDF(int month, int year) async {
  final pdf = pw.Document();
  pdf.addPage(
    pw.Page(
      build: (context) => pw.Column(
        children: [
          pw.Text('Monthly Report - ${_monthName(month)} $year', style: pw.TextStyle(fontSize: 24)),
          pw.SizedBox(height: 20),
          pw.Text('This is a placeholder. In real app, load data from API.'),
        ],
      ),
    ),
  );
  return pdf.save();
}

String _monthName(int month) => DateFormat('MMMM').format(DateTime(2020, month));