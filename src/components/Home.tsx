import { useEffect, useState } from "react";
import { Container, Row, Form, Spinner, Alert, InputGroup, Button, } from "react-bootstrap";
import { API_URL } from "../api";
import type { News, ArticlesResponse } from "../types/news";
import ArticleCard from "./ArticleCard";

const Home = () => {
    const [articles, setArticles] = useState<News[]>([])
    const [totalCount, setTotalCount] = useState<number>(0)
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const fetchArticles = async (query = '') => {
        setLoading(true)
        setError(null)
        try{
            const url = query 
                ? `${API_URL}?search=${encodeURIComponent(query)}`
                : `${API_URL}?limit=12}`
            const response = await fetch(url)
            if (!response.ok) throw new Error('Errore nel caricamento delle notizie')
            const data: ArticlesResponse = await response.json()
            setArticles(data.results)
            setTotalCount(data.count)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Errore sconosciuto')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchArticles()
    }, [])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        fetchArticles(searchQuery.trim())
    }

    const handleClear = () => {
        setSearchQuery('')
        fetchArticles('')
    }

    return (
        <Container>
            <div className="text-center mb-4">
                <h1 className="fw-bold">Benvenuti su Spaceflight News</h1>
                <p className="text-muted mb-0">Le ultime notizie sui voli spaziali</p>
                <p className="text-muted small">{totalCount} articoli disponibili</p>
            </div>

            <Form onSubmit={handleSubmit} className="mb-4">
                <InputGroup>
                    <Form.Control type="text" placeholder="Cerca (es. Artemis) e premi Invio" value={searchQuery} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)} />
                    {searchQuery && (
                        <Button variant="outline-secondary" type="button" onClick={handleClear} aria-label="Cancella ricerca">
                            ×
                        </Button>
                    )}
                </InputGroup>
            </Form>

            {loading && (
                <div className="text-center my-5">
                    <Spinner animation="border" variant="primary" />
                </div>
            )}

            {error && <Alert variant="danger">{error}</Alert>}

            {!loading && !error && (
                <Row>
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </Row>
            )}
        </Container>
    )
}

export default Home