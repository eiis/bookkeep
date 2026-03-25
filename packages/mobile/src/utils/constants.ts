// Resolve the API host from Metro in dev so emulator and USB devices can share
// the same build without hand-editing IPs on every run.
import { NativeModules, Platform } from 'react-native';

type MaybeSourceCodeModule = {
  getConstants?: () => { scriptURL?: string };
  scriptURL?: string;
};

function getDevServerHost() {
  if (!__DEV__) {
    return undefined;
  }

  const sourceCodeModule = NativeModules.SourceCode as MaybeSourceCodeModule;
  const scriptURL =
    sourceCodeModule?.getConstants?.().scriptURL ?? sourceCodeModule?.scriptURL;

  if (!scriptURL) {
    return undefined;
  }

  try {
    return new URL(scriptURL).hostname;
  } catch {
    const match = scriptURL.match(/^https?:\/\/([^/:]+)/i);
    return match?.[1];
  }
}

function isAndroidEmulator() {
  if (Platform.OS !== 'android') {
    return false;
  }

  const constants = Platform.constants as Record<string, unknown>;
  const fingerprint = String(constants.Fingerprint ?? '');
  const model = String(constants.Model ?? '');
  const brand = String(constants.Brand ?? '');
  const descriptor = `${fingerprint} ${model} ${brand}`;

  return /generic|sdk|emulator|simulator|goldfish|ranchu/i.test(descriptor);
}

function resolveAndroidApiHost() {
  const devServerHost = getDevServerHost();

  if (!devServerHost) {
    return isAndroidEmulator() ? '10.0.2.2' : 'localhost';
  }

  if (
    isAndroidEmulator() &&
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(devServerHost)
  ) {
    return '10.0.2.2';
  }

  return devServerHost;
}

function resolveDefaultApiHost() {
  return getDevServerHost() ?? 'localhost';
}

export const API_BASE_URL =
  Platform.select({
    android: `http://${resolveAndroidApiHost()}:3000`,
    ios: `http://${resolveDefaultApiHost()}:3000`,
    default: `http://${resolveDefaultApiHost()}:3000`,
  }) ?? 'http://localhost:3000';

export const ICON_MAP: Record<string, string> = {
  // Expense icons (FontAwesome5)
  food: 'silverware-fork-knife',
  car: 'car',
  shopping: 'shopping',
  home: 'home',
  gamepad: 'gamepad-variant',
  hospital: 'hospital-box',
  book: 'book-open-variant',
  phone: 'cellphone',
  tshirt: 'tshirt-crew',
  building: 'office-building',
  'ellipsis-h': 'dots-horizontal',
  // Income icons
  briefcase: 'briefcase',
  clock: 'clock-outline',
  'chart-line': 'chart-line',
  gift: 'gift',
};
