import { Card, Button, Col } from "react-bootstrap"
import { Link } from "react-router"
import type { News } from "../types/news"
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { toggleSave } from "../redux/savedSlice"

interface ArticleCardProps {
    article: News
}

const ArticleCard = ({ article }: ArticleCardProps) => {
    const dispatch = useAppDispatch()
    const isSaved = useAppSelector((state) =>
        state.saved.items.some((items) => items.id === article.id)
    )

    const formattedDate = new Date(article.published_at).toLocaleString('it-IT', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })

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
        <Col xs={12} md={6} lg={4} className='mb-4'>
            <Card className='h-100 shadow-sm'>
                <Card.Img variant='top' src={article.image_url} alt={article.title} />
                <Card.Body className='d-flex flex-column'>
                    <Card.Title className="fs-6 fw-bold">{article.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted small">
                        {article.news_site} · {formattedDate}
                    </Card.Subtitle>
                    <Card.Text className="small text-secondary flex-grow-1">
                        {article.summary}
                    </Card.Text>
                    <div className="d-flex gap-2 mt-3">
                        <Link to={`/article/${article.id}`} className="btn btn-primary btn-sm">
                            Leggi
                        </Link>
                        <Button variant={isSaved ? 'warning' : 'outline-warning'} size="sm" onClick={handleToggleSave}>
                            {isSaved ? 'Salvata' : 'Salva'}
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Col>
    )
}

export default ArticleCard