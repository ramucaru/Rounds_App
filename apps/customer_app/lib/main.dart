import 'package:flutter/material.dart';
void main() => runApp(const RoundzApp());
class RoundzModule { const RoundzModule(this.name, this.route); final String name; final String route; }
const modules = <RoundzModule>[
  RoundzModule('Auth', '/auth'),
  RoundzModule('Booking', '/booking'),
  RoundzModule('Tracking', '/tracking'),
  RoundzModule('Wallet', '/wallet'),
  RoundzModule('Notification', '/notification'),
  RoundzModule('Trip History', '/trip-history'),
  RoundzModule('Profile', '/profile'),
  RoundzModule('Support', '/support')
];
class RoundzApp extends StatelessWidget { const RoundzApp({super.key}); @override Widget build(BuildContext context) => MaterialApp(title: 'Roundz Customer', theme: ThemeData(colorSchemeSeed: const Color(0xFF4F46E5), useMaterial3: true), home: const ModuleShell()); }
class ModuleShell extends StatelessWidget { const ModuleShell({super.key}); @override Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: const Text('Roundz Customer')), body: ListView.separated(padding: const EdgeInsets.all(16), itemCount: modules.length, separatorBuilder: (_, __) => const SizedBox(height: 12), itemBuilder: (context, index) { final module = modules[index]; return Card(child: ListTile(title: Text(module.name), subtitle: Text('Microfrontend route: ${module.route}'), trailing: const Icon(Icons.chevron_right))); })); }
