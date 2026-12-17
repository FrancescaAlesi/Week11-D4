import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MyNavbar from './components/common/MyNavbar'
import Home from './components/Home'
import ArticleDetail from './components/ArticleDetail'
import SavedArticles from './components/SavedArticles'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <MyNavbar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/article/:id' element={<ArticleDetail />} />
                <Route path='/saved' element={<SavedArticles />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
