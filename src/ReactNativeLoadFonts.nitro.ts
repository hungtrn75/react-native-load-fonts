import type { HybridObject } from 'react-native-nitro-modules';

export interface ReactNativeLoadFonts extends HybridObject<{
  ios: 'swift';
  android: 'kotlin';
}> {
  loadFont(name: string, data: string, type: string): Promise<string>;
  loadFontFromFile(name: string, filePath: string): Promise<string>;
}
