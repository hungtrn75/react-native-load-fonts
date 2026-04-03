import NitroModules
import CoreText
import UIKit

class ReactNativeLoadFonts: HybridReactNativeLoadFontsSpec {
    
    private func loadFontWithData(fontDataProvider: CGDataProvider) throws -> String {
        guard let newFont = CGFont(fontDataProvider) else {
            throw NSError(domain: "ReactNativeLoadFonts", code: 1, userInfo: [NSLocalizedDescriptionKey: "Failed to create font from data provider"])
        }
        
        guard let newFontNameString = newFont.postScriptName else {
            throw NSError(domain: "ReactNativeLoadFonts", code: 2, userInfo: [NSLocalizedDescriptionKey: "Failed to get font postscript name"])
        }
        let newFontName = newFontNameString as String
        
        if UIFont(name: newFontName, size: 16) != nil {
            return newFontName
        }
        
        var error: Unmanaged<CFError>?
        if !CTFontManagerRegisterGraphicsFont(newFont, &error) {
            if let retainedError = error?.takeRetainedValue() {
                throw retainedError as Error
            } else {
                throw NSError(domain: "ReactNativeLoadFonts", code: 3, userInfo: [NSLocalizedDescriptionKey: "Unknown error registering font"])
            }
        }
        
        return newFontName
    }

    func loadFont(name: String, data: String, type: String) throws -> Promise<String> {
        return Promise.async {
            var base64Data = data
            if data.lowercased().hasPrefix("data:") {
                let parts = data.components(separatedBy: ",")
                if parts.count > 1 {
                    base64Data = parts[1]
                }
            }
            
            guard let decodedData = Data(base64Encoded: base64Data, options: .ignoreUnknownCharacters) else {
                throw NSError(domain: "ReactNativeLoadFonts", code: 4, userInfo: [NSLocalizedDescriptionKey: "Invalid base64 data"])
            }
            
            guard let fontDataProvider = CGDataProvider(data: decodedData as CFData) else {
                throw NSError(domain: "ReactNativeLoadFonts", code: 5, userInfo: [NSLocalizedDescriptionKey: "Failed to create data provider"])
            }
            
            return try self.loadFontWithData(fontDataProvider: fontDataProvider)
        }
    }
    
    func loadFontFromFile(name: String, filePath: String) throws -> Promise<String> {
        return Promise.async {
            let url = URL(fileURLWithPath: filePath)
            guard let fontDataProvider = CGDataProvider(url: url as CFURL) else {
                throw NSError(domain: "ReactNativeLoadFonts", code: 6, userInfo: [NSLocalizedDescriptionKey: "Failed to create data provider from file"])
            }
            
            return try self.loadFontWithData(fontDataProvider: fontDataProvider)
        }
    }
}
