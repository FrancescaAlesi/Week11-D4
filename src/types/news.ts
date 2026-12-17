export interface SpaceEvent {
    event_id: number
    provider: string
}

export interface SpaceLaunch {
    launch_id: string
    provider: string
}

export interface Author {
    name: string
}

export interface News {
    id: number
    title: string
    authors: Author[]
    url: string
    image_url: string
    news_site: string
    summary: string
    published_at: string
    updated_at: string
    featured: boolean
    launches: SpaceLaunch[]
    events: SpaceEvent[]
}

export interface ArticlesResponse {
    count: number
    next: string | null
    previous: string | null
    results: News[]
}

export type SavedNews = Pick<News, 'id' | 'title' | 'news_site'>