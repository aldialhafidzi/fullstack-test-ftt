interface OptionsType extends RequestInit {
    timeout?: number
    revalidate?: number
    tags?: any[]
    body?: any,
    cache?: RequestCache
}

async function fetcher(resource: string, options?: OptionsType) {
    const timeout = options?.timeout || 60000
    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), timeout)

    let customOptions: any = {
        ...options,
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json',
            ...options?.headers
        }
    }

    if (customOptions?.headers?.['Content-Type'] === 'multipart/form-data') {
        delete customOptions?.headers?.['Content-Type']
    }

    const url = `${process.env.NEXT_PUBLIC_API_URL}${resource}`
    const response = await fetch(url, {
        ...customOptions,
        signal: controller.signal,
    })

    if (response?.status === 403) {
        window.location.href = '/403'
    }

    if (response?.status === 401) {
        // Do Logout
    }

    clearTimeout(id)
    return response
}

export default fetcher