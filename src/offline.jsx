import { createRoot } from 'react-dom/client'
import './index.css'
import Notebook from './components/notebook/Notebook'
import MusicToggle from './components/MusicToggle'
import notebookContent from './data/notebookContent'
import { story } from './content'

createRoot(document.getElementById('root')).render(
  <>
    <Notebook content={notebookContent} />
    <MusicToggle content={story.music.notebook} />
  </>,
)
