import 'package:esc_pos_printer/esc_pos_printer.dart';
import 'package:esc_pos_utils/esc_pos_utils.dart';

class PrintService {
  static Future<void> printDailyExpense(String messName, List<Map<String, dynamic>> items, double total) async {
    final printer = await CapabilityProfile.load();
    final ticket = Ticket(PaperSize.mm80);
    ticket.text('$messName - Daily Expense', styles: PosStyles(align: PosAlign.center, bold: true));
    ticket.hr();
    for (var item in items) {
      ticket.row([PosColumn(text: item['title'], width: 6), PosColumn(text: '৳${item['amount']}', width: 2, styles: PosStyles(align: PosAlign.right))]);
    }
    ticket.hr();
    ticket.row([PosColumn(text: 'Total:', width: 6, styles: PosStyles(bold: true)), PosColumn(text: '৳$total', width: 2, styles: PosStyles(align: PosAlign.right, bold: true))]);
    ticket.feed(2);
    ticket.cut();
    await printer.connect('bluetooth://00:00:00:00:00:00').then((printer) => printer.printTicket(ticket));
  }
}