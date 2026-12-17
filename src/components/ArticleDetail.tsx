import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Container, Button, Spinner, Alert } from 'react-bootstrap'
import { API_URL } from '../api'
import type { News } from '../types/news'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { toggleSave } from '../redux/savedSlice'

const ArticleDetail = () => {
    const { id } = useParams<{ id: string }>()
    const [article, setArticle] = useState<News | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const dispatch = useAppDispatch()
    const isSaved = useAppSelector((state) =>
        state.saved.items.some((item) => item.id === Number(id))
    )

    useEffect(() => {
        const fetchDetail = async () => {
            setLoading(true)
            setError(null)
            try {
                const response = await fetch(`${API_URL}${id}/`)
                if (!response.ok) throw new Error('Articolo non trovato')
                const data: News = await response.json()
                setArticle(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Errore sconosciuto')
            } finally {
                setLoading(false)
            }
        }

        if (id) fetchDetail()
    }, [id])

    if (loading) {
        return (
            <Container className="text-center my-5">
                <Spinner animation="border" variant="primary" />
            </Container>
        )
    }

    if (error || !article) {
        return (
            <Container>
                <Alert variant="danger">{error ?? 'Articolo non trovato'}</Alert>
            </Container>
        )
    }

    const formattedDate = new Date(article.published_at).toLocaleString('it-IT', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })

    const authorName = article.authors?.[0]?.name ?? article.news_site

    const handleToggleSave = () => {
        dispatch(
            toggleSave({
                id: article.id,
                title: article.title,
                news_site: article.news_site,
            })
        )
    }

    return (
        <Container className="pb-5">
            <img src={article.image_url} alt={article.title} className="article-detail-img mb-4" />
            <h1 className="fw-bold">{article.title}</h1>
            <p className="text-muted small">
                {authorName} · {article.news_site} · {formattedDate}
            </p>
            <p className="mt-3">{article.summary}</p>
            <div className="d-flex gap-2 mt-4">
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn btn-success">
                    Leggi l&apos;articolo completo
                </a>
                <Button variant={isSaved ? 'warning' : 'outline-warning'} onClick={handleToggleSave}>
                    {isSaved ? 'Salvata' : 'Salva'}
                </Button>
            </div>
        </Container>
    )
}

export default ArticleDetail
