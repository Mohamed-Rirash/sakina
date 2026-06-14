import Constants from 'expo-constants';

// Constructs the correct URL for Expo Router API routes when called from a native device.
// LAN mode:    hostUri = "192.168.1.4:8081"  → http://192.168.1.4:8081/api/verse
// Tunnel mode: hostUri = "abcd.ngrok.io"      → https://abcd.ngrok.io/api/verse
export function getApiUrl(path: string): string {
  if (!__DEV__) return path;

  const hostUri = Constants.expoConfig?.hostUri ?? 'localhost:8081';
  const isLan = hostUri.includes(':');
  const scheme = isLan ? 'http' : 'https';
  return `${scheme}://${hostUri}${path}`;
}
