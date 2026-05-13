import NowPaymentsWebhookController from './NowPaymentsWebhookController'
import TelegramWebhookController from './TelegramWebhookController'
import WelcomeController from './WelcomeController'
import DashboardController from './DashboardController'
import BotController from './BotController'
import TelegramUserController from './TelegramUserController'
import Settings from './Settings'

const Controllers = {
    NowPaymentsWebhookController: Object.assign(NowPaymentsWebhookController, NowPaymentsWebhookController),
    TelegramWebhookController: Object.assign(TelegramWebhookController, TelegramWebhookController),
    WelcomeController: Object.assign(WelcomeController, WelcomeController),
    DashboardController: Object.assign(DashboardController, DashboardController),
    BotController: Object.assign(BotController, BotController),
    TelegramUserController: Object.assign(TelegramUserController, TelegramUserController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers