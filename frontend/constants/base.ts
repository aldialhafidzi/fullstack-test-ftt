export type BaseResponse<T> = {
    success: boolean
    message: string
    data?: T,
    meta: MetaResponse
}

export type MetaResponse = {
    page: number
    limit: number
    total: number
    totalPage: number
}

export type BaseQueryParams = {
    page: number
    limit: number
    orderBy: string
    orderType: string
    search: string
}