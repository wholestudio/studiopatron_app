/**
 * Starts Next.js with the default Local URL (localhost:3000) and prints the
 * Wi-Fi LAN address for mobile access (Next may still log Ethernet first).
 */
import { spawn } from 'node:child_process';
import { networkInterfaces } from 'node:os';

function isIPv4(net) {
  return net.family === 'IPv4' || net.family === 4;
}

function ipv4From(name) {
  for (const net of networkInterfaces()[name] ?? []) {
    if (isIPv4(net) && !net.internal) return net.address;
  }
  return null;
}

function getWifiIPv4() {
  const names = Object.keys(networkInterfaces());
  const wifiNames = names.filter((name) => /wi-?fi|wlan|wireless/i.test(name));

  for (const name of wifiNames) {
    const address = ipv4From(name);
    if (address) return { address, interfaceName: name };
  }

  // Fallback: prefer home LAN 192.168.* over other adapters.
  for (const name of names) {
    const address = ipv4From(name);
    if (address?.startsWith('192.168.')) {
      return { address, interfaceName: name };
    }
  }

  return null;
}

const wifi = getWifiIPv4();
const port = process.env.PORT || '3000';

if (wifi) {
  console.log(`Network (Wi-Fi / ${wifi.interfaceName}): http://${wifi.address}:${port}`);
} else {
  console.log('Network (Wi-Fi): no Wireless LAN IPv4 found');
}

const child = spawn('npx', ['next', 'dev', '--turbopack'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 0);
});
