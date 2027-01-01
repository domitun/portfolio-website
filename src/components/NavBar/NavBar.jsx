import { NavLink } from 'react-router'
import './NavBar.css'
import { Sun } from 'lucide-react'

export default function NavBar() {
    return (
        <nav className="navbar">
            <ul class="navbar-menu">
                <li>
                    <NavLink to="/" end>Home</NavLink>
                </li>
                <li>
                    <NavLink to="/projects" end>Projects</NavLink>
                </li>
                <li>
                    <a href="#contact">Contact</a>
                </li>
            </ul>
            <Sun/>
        </nav>
    )
}