class SidebarPage extends BasePage {

  /* ---------- Locators ---------- */

  get sidebarContainer() {
    // ScrollView is MUCH safer than deep absolute XPath
    return $('//android.widget.ScrollView');
  }

  get logoutOption() {
    return $(`//android.widget.TextView[@text='Log Out']`);
  }

  get confirmYesButton() {
    return $('android=new UiSelector().resourceId("android:id/button1")');
  }

  /* ---------- Actions ---------- */

  async scrollToLogout(maxScrolls = 5) {
    const sidebar = await this.sidebarContainer;

    for (let i = 0; i < maxScrolls; i++) {
      if (await this.logoutOption.isDisplayed()) {
        return;
      }

      await MobileUtils.scrollInsideElement(sidebar, 'down');
    }

    throw new Error('❌ Logout option not found after scrolling');
  }

  async selectLogoutOption() {
    console.log('🔍 Looking for Logout option');

    if (!(await this.logoutOption.isDisplayed())) {
      await this.scrollToLogout();
    }

    await this.logoutOption.click();
    console.log('✅ Logout clicked');
  }

  async confirmLogout() {
    if (await this.confirmYesButton.isDisplayed()) {
      await this.confirmYesButton.click();
    }
  }

  async logout() {
    await this.selectLogoutOption();
    await this.confirmLogout();
  }
}