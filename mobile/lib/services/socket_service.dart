import 'package:socket_io_client/socket_io_client.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class SocketService {
  static Socket connect() {
    String url = dotenv.env['SOCKET_URL'] ?? 'http://localhost:5000';
    Socket socket = io(url, OptionBuilder().setTransports(['websocket']).build());
    socket.connect();
    return socket;
  }
}