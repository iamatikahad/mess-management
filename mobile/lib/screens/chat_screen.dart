import 'package:flutter/material.dart';
import 'package:socket_io_client/socket_io_client.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../services/socket_service.dart';

class ChatScreen extends StatefulWidget {
  @override
  _ChatScreenState createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final TextEditingController _controller = TextEditingController();
  List<Map<String, dynamic>> _messages = [];
  late Socket _socket;

  @override
  void initState() {
    super.initState();
    final auth = Provider.of<AuthProvider>(context, listen: false);
    _socket = SocketService.connect();
    _socket.emit('join-mess', auth.user!.messId);
    _socket.on('new-message', (data) {
      setState(() {
        _messages.add(Map.from(data));
      });
    });
  }

  void _sendMessage() {
    if (_controller.text.trim().isEmpty) return;
    final auth = Provider.of<AuthProvider>(context, listen: false);
    final msg = {'messId': auth.user!.messId, 'senderId': auth.user!.id, 'message': _controller.text, 'timestamp': DateTime.now().toIso8601String()};
    _socket.emit('chat-message', msg);
    setState(() {
      _messages.add(msg);
    });
    _controller.clear();
  }

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    return Scaffold(
      appBar: AppBar(title: Text('Group Chat')),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              reverse: true,
              itemCount: _messages.length,
              itemBuilder: (ctx, i) {
                final msg = _messages[_messages.length - 1 - i];
                final isMe = msg['senderId'] == auth.user?.id;
                return Align(
                  alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                  child: Container(
                    margin: EdgeInsets.all(4),
                    padding: EdgeInsets.all(8),
                    decoration: BoxDecoration(color: isMe ? Colors.blue : Colors.grey.shade300, borderRadius: BorderRadius.circular(8)),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      if (!isMe) Text(msg['senderId'], style: TextStyle(fontWeight: FontWeight.bold)),
                      Text(msg['message']),
                    ]),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: EdgeInsets.all(8),
            child: Row(
              children: [
                Expanded(child: TextField(controller: _controller, decoration: InputDecoration(hintText: 'Type a message'))),
                IconButton(icon: Icon(Icons.send), onPressed: _sendMessage),
              ],
            ),
          ),
        ],
      ),
    );
  }
}