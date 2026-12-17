import { Container, ListGroup, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { removeSaved } from '../redux/savedSlice'

const SavedArticles = () => {
    const dispatch = useAppDispatch()
    const savedItems = useAppSelector((state) => state.saved.items)

    return (
        <Container>
            <div className="text-center mb-4">
                <h1 className="fw-bold">Notizie salvate</h1>
                <p className="text-muted">
                    {savedItems.length} {savedItems.length === 1 ? 'notizia' : 'notizie'}
                </p>
            </div>

            {savedItems.length === 0 ? (
                <p className="text-center text-muted">Non hai ancora salvato notizie.</p>
            ) : (
                <ListGroup>
                    {savedItems.map((article) => (
                        <ListGroup.Item key={article.id} className="d-flex justify-content-between align-items-center gap-3">
                            <div>
                                <Link to={`/article/${article.id}`} className="text-decoration-none">
                                    {article.title}
                                </Link>{' '}
                                <span className="text-muted small">({article.news_site})</span>
                            </div>
                            <Button variant="outline-danger" size="sm" onClick={() => dispatch(removeSaved(article.id))}>
                                Elimina
                            </Button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            )}
        </Container>
    )
}

export default SavedArticles
