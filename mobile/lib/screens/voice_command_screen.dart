import 'package:flutter/material.dart';
import 'package:speech_to_text/speech_to_text.dart';
import 'package:provider/provider.dart';
import '../services/api_service.dart';
import '../providers/meal_provider.dart';

class VoiceCommandScreen extends StatefulWidget {
  @override
  _VoiceCommandScreenState createState() => _VoiceCommandScreenState();
}

class _VoiceCommandScreenState extends State<VoiceCommandScreen> {
  final SpeechToText _speech = SpeechToText();
  bool _isListening = false;
  String _text = '';
  String _result = '';

  @override
  void initState() {
    super.initState();
    _initSpeech();
  }

  _initSpeech() async {
    await _speech.initialize();
  }

  void _listen() async {
    if (!_isListening) {
      bool available = await _speech.initialize();
      if (available) {
        _speech.listen(
          onResult: (result) {
            setState(() {
              _text = result.recognizedWords;
            });
            _sendCommand(_text);
          },
        );
        setState(() => _isListening = true);
      }
    } else {
      _speech.stop();
      setState(() => _isListening = false);
    }
  }

  void _sendCommand(String command) async {
    final api = ApiService();
    try {
      final res = await api.post('/voice', {'command': command});
      setState(() => _result = res.toString());
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Command processed: $command')));
    } catch (e) {
      setState(() => _result = 'Error: Could not understand');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Voice Command')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Say something like:', style: TextStyle(fontSize: 16)),
            Text('"House 12 lunch 1" or "Bazar 500"', style: TextStyle(color: Colors.grey)),
            SizedBox(height: 30),
            FloatingActionButton(
              onPressed: _listen,
              child: Icon(_isListening ? Icons.mic : Icons.mic_none),
              backgroundColor: _isListening ? Colors.red : Colors.blue,
            ),
            SizedBox(height: 20),
            Text(_text, style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            SizedBox(height: 10),
            Text(_result, style: TextStyle(fontSize: 14, color: Colors.green)),
          ],
        ),
      ),
    );
  }
}