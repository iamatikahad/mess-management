import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:provider/provider.dart';
import '../services/api_service.dart';

class BarcodeScannerScreen extends StatefulWidget {
  @override
  _BarcodeScannerScreenState createState() => _BarcodeScannerScreenState();
}

class _BarcodeScannerScreenState extends State<BarcodeScannerScreen> {
  final MobileScannerController _controller = MobileScannerController();
  String _result = '';

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _onDetect(BarcodeCapture capture) async {
    final code = capture.barcodes.first.rawValue;
    if (code != null) {
      final api = ApiService();
      final res = await api.post('/barcode/scan', {'barcode': code});
      setState(() {
        _result = 'Product: ${res['name'] ?? 'Unknown'}\n${res['message'] ?? ''}';
      });
      _controller.stop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Barcode Scanner')),
      body: Column(
        children: [
          Expanded(
            flex: 3,
            child: MobileScanner(
              controller: _controller,
              onDetect: _onDetect,
            ),
          ),
          Expanded(
            child: Container(
              padding: EdgeInsets.all(16),
              child: Column(
                children: [
                  Text('Scanned Result:', style: TextStyle(fontWeight: FontWeight.bold)),
                  Text(_result),
                  ElevatedButton(
                    onPressed: () => _controller.start(),
                    child: Text('Scan Again'),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}