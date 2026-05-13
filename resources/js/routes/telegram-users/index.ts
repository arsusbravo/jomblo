import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/telegram-users',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TelegramUserController::index
* @see app/Http/Controllers/TelegramUserController.php:14
* @route '/telegram-users'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
export const show = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/telegram-users/{telegramUser}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
show.url = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { telegramUser: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { telegramUser: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            telegramUser: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        telegramUser: typeof args.telegramUser === 'object'
        ? args.telegramUser.id
        : args.telegramUser,
    }

    return show.definition.url
            .replace('{telegramUser}', parsedArgs.telegramUser.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
show.get = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
show.head = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
const showForm = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
showForm.get = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TelegramUserController::show
* @see app/Http/Controllers/TelegramUserController.php:23
* @route '/telegram-users/{telegramUser}'
*/
showForm.head = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\TelegramUserController::updateCredits
* @see app/Http/Controllers/TelegramUserController.php:34
* @route '/telegram-users/{telegramUser}/credits'
*/
export const updateCredits = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCredits.url(args, options),
    method: 'put',
})

updateCredits.definition = {
    methods: ["put"],
    url: '/telegram-users/{telegramUser}/credits',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\TelegramUserController::updateCredits
* @see app/Http/Controllers/TelegramUserController.php:34
* @route '/telegram-users/{telegramUser}/credits'
*/
updateCredits.url = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { telegramUser: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { telegramUser: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            telegramUser: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        telegramUser: typeof args.telegramUser === 'object'
        ? args.telegramUser.id
        : args.telegramUser,
    }

    return updateCredits.definition.url
            .replace('{telegramUser}', parsedArgs.telegramUser.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TelegramUserController::updateCredits
* @see app/Http/Controllers/TelegramUserController.php:34
* @route '/telegram-users/{telegramUser}/credits'
*/
updateCredits.put = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCredits.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\TelegramUserController::updateCredits
* @see app/Http/Controllers/TelegramUserController.php:34
* @route '/telegram-users/{telegramUser}/credits'
*/
const updateCreditsForm = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateCredits.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TelegramUserController::updateCredits
* @see app/Http/Controllers/TelegramUserController.php:34
* @route '/telegram-users/{telegramUser}/credits'
*/
updateCreditsForm.put = (args: { telegramUser: number | { id: number } } | [telegramUser: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateCredits.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateCredits.form = updateCreditsForm

const telegramUsers = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
    updateCredits: Object.assign(updateCredits, updateCredits),
}

export default telegramUsers