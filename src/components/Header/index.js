// Write your JS code here
import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <div className="bg-container-header">
    <Link to="/" className="link-items">
      Home
    </Link>
    <Link to="/about" className="link-items">
      About
    </Link>
  </div>
)
export default Header
