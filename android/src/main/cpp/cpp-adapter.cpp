#include <jni.h>
#include "hungtrn75_reactnativeloadfontsOnLoad.hpp"

#include <fbjni/fbjni.h>


JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return facebook::jni::initialize(vm, []() {
    margelo::nitro::hungtrn75_reactnativeloadfonts::registerAllNatives();
  });
}