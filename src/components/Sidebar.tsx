import { Home, Compass, Clock, ThumbsUp, Settings, HelpCircle, Flag, PlaySquare, Film, Music, Gamepad, Trophy, Lightbulb } from 'lucide-react'
import './Sidebar.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const mainLinks = [
  { icon: Home, label: 'Accueil' },
  { icon: Compass, label: 'Explorer' },
  { icon: PlaySquare, label: 'Mes vidéos' },
  { icon: Film, label: 'Films' },
  { icon: Music, label: 'Musique' },
  { icon: Gamepad, label: 'Jeux' },
  { icon: Trophy, label: 'Sports' },
]

const libraryLinks = [
  { icon: Clock, label: 'Historique' },
  { icon: ThumbsUp, label: 'Vidéos aimées' },
]

const settingsLinks = [
  { icon: Settings, label: 'Paramètres' },
  { icon: HelpCircle, label: 'Aide' },
  { icon: Flag, label: 'Signalement' },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-section">
          <h3 className="sidebar-title">Menu</h3>
          <nav className="sidebar-nav">
            {mainLinks.map((link) => (
              <a key={link.label} href="#" className="sidebar-link">
                <link.icon size={20} />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">Bibliothèque</h3>
          <nav className="sidebar-nav">
            {libraryLinks.map((link) => (
              <a key={link.label} href="#" className="sidebar-link">
                <link.icon size={20} />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">Catégories</h3>
          <nav className="sidebar-nav">
            <a href="#" className="sidebar-link">
              <Lightbulb size={20} />
              <span>Actualités</span>
            </a>
            <a href="#" className="sidebar-link">
              <Trophy size={20} />
              <span>Sport</span>
            </a>
            <a href="#" className="sidebar-link">
              <Gamepad size={20} />
              <span>Jeux vidéo</span>
            </a>
          </nav>
        </div>

        <div className="sidebar-section">
          <nav className="sidebar-nav">
            {settingsLinks.map((link) => (
              <a key={link.label} href="#" className="sidebar-link">
                <link.icon size={20} />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <p>À propos • Presse • Copyright</p>
          <p>Contactez-nous • Créateurs • Publicités</p>
          <p>Développeurs</p>
          <p className="copyright">© 2024 VideoStream</p>
        </div>
      </aside>
    </>
  )
}
