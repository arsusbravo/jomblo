import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/bots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::index
* @see app/Http/Controllers/BotController.php:14
* @route '/bots'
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
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/bots/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::create
* @see app/Http/Controllers/BotController.php:21
* @route '/bots/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\BotController::store
* @see app/Http/Controllers/BotController.php:26
* @route '/bots'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/bots',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BotController::store
* @see app/Http/Controllers/BotController.php:26
* @route '/bots'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BotController::store
* @see app/Http/Controllers/BotController.php:26
* @route '/bots'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BotController::store
* @see app/Http/Controllers/BotController.php:26
* @route '/bots'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BotController::store
* @see app/Http/Controllers/BotController.php:26
* @route '/bots'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
export const edit = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/bots/{bot}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
edit.url = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { bot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            bot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        bot: typeof args.bot === 'object'
        ? args.bot.id
        : args.bot,
    }

    return edit.definition.url
            .replace('{bot}', parsedArgs.bot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
edit.get = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
edit.head = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
const editForm = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
editForm.get = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BotController::edit
* @see app/Http/Controllers/BotController.php:43
* @route '/bots/{bot}/edit'
*/
editForm.head = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
export const update = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/bots/{bot}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
update.url = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { bot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            bot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        bot: typeof args.bot === 'object'
        ? args.bot.id
        : args.bot,
    }

    return update.definition.url
            .replace('{bot}', parsedArgs.bot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
update.put = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
update.patch = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
const updateForm = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
updateForm.put = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BotController::update
* @see app/Http/Controllers/BotController.php:50
* @route '/bots/{bot}'
*/
updateForm.patch = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\BotController::destroy
* @see app/Http/Controllers/BotController.php:70
* @route '/bots/{bot}'
*/
export const destroy = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/bots/{bot}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\BotController::destroy
* @see app/Http/Controllers/BotController.php:70
* @route '/bots/{bot}'
*/
destroy.url = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { bot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            bot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        bot: typeof args.bot === 'object'
        ? args.bot.id
        : args.bot,
    }

    return destroy.definition.url
            .replace('{bot}', parsedArgs.bot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BotController::destroy
* @see app/Http/Controllers/BotController.php:70
* @route '/bots/{bot}'
*/
destroy.delete = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\BotController::destroy
* @see app/Http/Controllers/BotController.php:70
* @route '/bots/{bot}'
*/
const destroyForm = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BotController::destroy
* @see app/Http/Controllers/BotController.php:70
* @route '/bots/{bot}'
*/
destroyForm.delete = (args: { bot: number | { id: number } } | [bot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const bots = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default bots