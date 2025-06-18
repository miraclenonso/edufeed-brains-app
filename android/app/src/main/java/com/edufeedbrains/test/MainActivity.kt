package com.edufeedbrains.test

import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.view.View
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import org.devio.rn.splashscreen.SplashScreen

class MainActivity : ReactActivity() {

  override fun onCreate(savedInstanceState: Bundle?) {
    SplashScreen.show(this) // 👈 MUST come first
    setTheme(R.style.SplashTheme) // 👈 Add this to prevent black screen flash

    super.onCreate(null)

    // Programmatic backup to set status and nav bar colors
    window.statusBarColor = Color.parseColor("#FFEDEDEE")
    window.navigationBarColor = Color.parseColor("#FFEDEDEE")

    // Light icons for light background (API 23+)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
      window.decorView.systemUiVisibility = (
        View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or
        View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
      )
    }
  }

  override fun getMainComponentName(): String = "EdufeedBrains"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
}
