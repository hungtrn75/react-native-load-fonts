package com.margelo.nitro.hungtrn75.reactnativeloadfonts
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class ReactNativeLoadFonts : HybridReactNativeLoadFontsSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
