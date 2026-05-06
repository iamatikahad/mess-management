import 'package:esc_pos_printer/esc_pos_printer.dart';
import 'package:esc_pos_utils/esc_pos_utils.dart';

class ThermalPrinter {
  static Future<void> printReceipt(String text) async {
    final profile = await CapabilityProfile.load();
    final printer = NetworkPrinter(PaperSize.mm80, profile);
    final bool connected = await printer.connect('192.168.1.100', port: 9100);
    if (connected) {
      printer.printText(text);
      printer.cut();
      printer.disconnect();
    }
  }
}