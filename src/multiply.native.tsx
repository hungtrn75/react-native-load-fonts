import { NitroModules } from 'react-native-nitro-modules';
import type { ReactNativeLoadFonts } from './ReactNativeLoadFonts.nitro';

const ReactNativeLoadFontsHybridObject =
  NitroModules.createHybridObject<ReactNativeLoadFonts>('ReactNativeLoadFonts');

export function multiply(a: number, b: number): number {
  return ReactNativeLoadFontsHybridObject.multiply(a, b);
}
