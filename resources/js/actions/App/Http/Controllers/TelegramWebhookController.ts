import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\TelegramWebhookController::handle
* @see app/Http/Controllers/TelegramWebhookController.php:16
* @route '/api/telegram/webhook/{token}'
*/
export const handle = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle.url(args, options),
    method: 'post',
})

handle.definition = {
    methods: ["post"],
    url: '/api/telegram/webhook/{token}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\TelegramWebhookController::handle
* @see app/Http/Controllers/TelegramWebhookController.php:16
* @route '/api/telegram/webhook/{token}'
*/
handle.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        token: args.token,
    }

    return handle.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TelegramWebhookController::handle
* @see app/Http/Controllers/TelegramWebhookController.php:16
* @route '/api/telegram/webhook/{token}'
*/
handle.post = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TelegramWebhookController::handle
* @see app/Http/Controllers/TelegramWebhookController.php:16
* @route '/api/telegram/webhook/{token}'
*/
const handleForm = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: handle.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TelegramWebhookController::handle
* @see app/Http/Controllers/TelegramWebhookController.php:16
* @route '/api/telegram/webhook/{token}'
*/
handleForm.post = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: handle.url(args, options),
    method: 'post',
})

handle.form = handleForm

const TelegramWebhookController = { handle }

export default TelegramWebhookController