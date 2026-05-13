import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\NowPaymentsWebhookController::handle
* @see app/Http/Controllers/NowPaymentsWebhookController.php:13
* @route '/api/nowpayments/webhook'
*/
export const handle = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle.url(options),
    method: 'post',
})

handle.definition = {
    methods: ["post"],
    url: '/api/nowpayments/webhook',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NowPaymentsWebhookController::handle
* @see app/Http/Controllers/NowPaymentsWebhookController.php:13
* @route '/api/nowpayments/webhook'
*/
handle.url = (options?: RouteQueryOptions) => {
    return handle.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NowPaymentsWebhookController::handle
* @see app/Http/Controllers/NowPaymentsWebhookController.php:13
* @route '/api/nowpayments/webhook'
*/
handle.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\NowPaymentsWebhookController::handle
* @see app/Http/Controllers/NowPaymentsWebhookController.php:13
* @route '/api/nowpayments/webhook'
*/
const handleForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: handle.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\NowPaymentsWebhookController::handle
* @see app/Http/Controllers/NowPaymentsWebhookController.php:13
* @route '/api/nowpayments/webhook'
*/
handleForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: handle.url(options),
    method: 'post',
})

handle.form = handleForm

const NowPaymentsWebhookController = { handle }

export default NowPaymentsWebhookController