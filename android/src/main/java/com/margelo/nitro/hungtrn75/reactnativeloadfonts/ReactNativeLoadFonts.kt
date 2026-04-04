package com.margelo.nitro.hungtrn75.reactnativeloadfonts

import android.graphics.Typeface
import android.util.Base64
import com.facebook.proguard.annotations.DoNotStrip
import com.facebook.react.common.assets.ReactFontManager
import com.margelo.nitro.NitroModules
import com.margelo.nitro.core.Promise
import java.io.File
import java.io.FileOutputStream
import java.util.concurrent.atomic.AtomicInteger

@DoNotStrip
class ReactNativeLoadFonts : HybridReactNativeLoadFontsSpec() {
  private val tempNameCounter = AtomicInteger(0)

  override fun loadFont(
    name: String,
    data: String,
    type: String
  ): Promise<String> {
    return Promise.async {
      val context = NitroModules.applicationContext
        ?: throw Exception("Invalid activity (context is null)")

      var realName = name
      var realData = data
      var realType = type

      if (realName.isEmpty()) {
        throw Exception("Name property empty")
      }
      if (realData.isEmpty()) {
        throw Exception("Data property empty")
      }

      if (realData.length >= 5 && realData.substring(0, 5).equals("data:", ignoreCase = true)) {
        val pos = realData.indexOf(',')
        if (pos > 0) {
          val encodingParams = realData.substring(5, pos).split(";")
          val mimeType = encodingParams[0]

          realData = realData.substring(pos + 1)

          if (realType.isEmpty() || realType == "null") {
            if (mimeType.equals("application/x-font-ttf", ignoreCase = true) ||
                mimeType.equals("application/x-font-truetype", ignoreCase = true) ||
                mimeType.equals("font/ttf", ignoreCase = true)) {
              realType = "ttf"
            } else if (mimeType.equals("application/x-font-opentype", ignoreCase = true) ||
                       mimeType.equals("font/opentype", ignoreCase = true)) {
              realType = "otf"
            }
          }
        }
      }

      if (realType.isEmpty() || realType == "null") {
        realType = "ttf"
      }

      try {
        val decodedBytes = Base64.decode(realData, Base64.DEFAULT)
        val ext = if (realType.startsWith(".")) realType else ".$realType"
        val cacheFile = File(context.cacheDir, "tempFont" + tempNameCounter.getAndIncrement() + ext)

        FileOutputStream(cacheFile).use { stream ->
          stream.write(decodedBytes)
        }

        val typeface = Typeface.createFromFile(cacheFile)

        if (typeface.isBold) realName += "_bold"
        if (typeface.isItalic) realName += "_italic"

        ReactFontManager.getInstance().setTypeface(realName, typeface.style, typeface)

        cacheFile.delete()

        return@async realName
      } catch (e: Exception) {
        throw Exception(e.message ?: "Failed to load font")
      }
    }
  }

  override fun loadFontFromFile(
    name: String,
    filePath: String
  ): Promise<String> {
    return Promise.async {
      if (filePath.isEmpty()) {
        throw Exception("filePath property empty")
      }
      val f = File(filePath)
      if (f.exists() && f.canRead()) {
        try {
          val typeface = Typeface.createFromFile(f)
          ReactFontManager.getInstance().setTypeface(name, typeface.style, typeface)
          return@async name
        } catch (e: Throwable) {
          throw Exception(e.message ?: "Failed to load font from file")
        }
      } else {
        throw Exception("invalid file")
      }
    }
  }
}
