import 'package:dio/dio.dart';
import 'dart:io';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {
  late Dio _dio;
  String baseUrl = dotenv.env['API_URL'] ?? 'http://localhost:5000/api';

  ApiService() {
    _dio = Dio(BaseOptions(baseUrl: baseUrl, connectTimeout: const Duration(seconds: 30)));
    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) async {
        final prefs = await SharedPreferences.getInstance();
        final token = prefs.getString('token');
        if (token != null) {
          options.headers['Authorization'] = 'Bearer $token';
        }
        return handler.next(options);
      },
    ));
  }

  Future<Map<String, dynamic>> get(String path) async {
    final response = await _dio.get(path);
    return response.data;
  }

  Future<Map<String, dynamic>> post(String path, dynamic data) async {
    final response = await _dio.post(path, data: data);
    return response.data;
  }

  Future<Map<String, dynamic>> put(String path, dynamic data) async {
    final response = await _dio.put(path, data: data);
    return response.data;
  }

  Future<Map<String, dynamic>> delete(String path) async {
    final response = await _dio.delete(path);
    return response.data;
  }

  Future<Response> download(String url, String savePath) async {
    return await _dio.download(url, savePath);
  }

  // New multipart method
  Future<Map<String, dynamic>> postMultipart(String path, Map<String, String> fields, File? file) async {
    FormData formData = FormData();
    fields.forEach((key, value) {
      formData.fields.add(MapEntry(key, value));
    });
    if (file != null) {
      formData.files.add(MapEntry('receipt', await MultipartFile.fromFile(file.path)));
    }
    final response = await _dio.post(path, data: formData);
    return response.data;
  }
}