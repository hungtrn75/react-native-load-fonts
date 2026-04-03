import { NitroModules } from 'react-native-nitro-modules';
import type { ReactNativeLoadFonts } from './ReactNativeLoadFonts.nitro';

const ReactNativeLoadFontsHybridObject =
  NitroModules.createHybridObject<ReactNativeLoadFonts>('ReactNativeLoadFonts');

interface FontData {
  name: string;
  data: string;
  type: string;
}

export const loadedFonts: { [name: string]: string } = {};
export function loadFont(
  name: string,
  data: string,
  type: string,
  forceLoad?: boolean
): Promise<string> {
  /* Check if this font was already loaded */
  if (!forceLoad && loadedFonts[name]) {
    const loadedFont = loadedFonts[name];
    if (loadedFont) {
      return Promise.resolve(loadedFont);
    }
  }

  /* Load font via native binary code */
  return new Promise((resolve, reject) => {
    ReactNativeLoadFontsHybridObject.loadFont(name, data, type)
      .then((givenName?: string) => {
        /* Loaded successfully... resolve promise with "real" font name */
        loadedFonts[name] = givenName!;
        resolve(givenName!);
      })
      .catch((err: Error | null) => {
        if (err) {
          reject(err);
          return;
        }

        /* Loaded successfully... resolve promise with "real" font name */
        loadedFonts[name] = 'error';
        resolve('');
      });
  });
}

export function loadFontFromFile(
  name: string,
  filePath: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    ReactNativeLoadFontsHybridObject.loadFontFromFile(name, filePath)
      .then((givenName?: string) => {
        resolve(givenName!);
      })
      .catch((err: Error | null) => {
        if (err) {
          reject(err);
          return;
        }

        resolve('');
      });
  });
}

export function loadFonts(
  fontList: FontData[] | FontData,
  forceLoad?: boolean
): Promise<string[]> {
  const _fontList: FontData[] = Array.isArray(fontList) ? fontList : [fontList];

  if (!_fontList.length) {
    return Promise.resolve([]);
  }

  return Promise.all(
    _fontList
      .filter((font) => font)
      .map((font) => loadFont(font.name, font.data, font.type, forceLoad))
  );
}
