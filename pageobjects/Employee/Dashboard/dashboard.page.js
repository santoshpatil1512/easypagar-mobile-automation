import BasePage from "../../base.page.js";
class DashboardPage extends BasePage {
  get dashboardIdentifierEmp() {
    return $(`//android.widget.TextView[@text='My Attendance']`);
  }

  async waitForDashboardEmp() {
    await this.dashboardIdentifierEmp.waitForDisplayed({ timeout: 15000 });
  }

  get sidebarMenuButton() {
    return $(`//android.widget.Button/android.widget.ImageView`);
  }

  async openSidebarMenu() {
    await this.sidebarMenuButton.click();
  }

  async clickMyAttendance() {
    await this.click(
      $(
        `//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[2]/android.view.ViewGroup`,
      ),
    );
  }

    async clickApplyLeave() {
    await this.click(
      $(
        `//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[5]/android.view.ViewGroup`,
      ),
    );
  }

      async clickApplyExpense() {
    await this.click(
      $(
        `//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[6]/android.view.ViewGroup`,
      ),
    );
  }
}

export default new DashboardPage();
