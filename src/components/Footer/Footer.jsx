import { Link } from 'react-router'
import './Footer.css'

export default function Footer () {
    return (
        <section className="footer">
            <p>
                © 2026 &nbsp;
                <Link to={"/"}>
                    domitundidor.com
                </Link>
            </p>
            <div className='footer-contacts'>
                    <a href='https://github.com/domitun'>
                        <img className='footer-contact-icon' src="/src/assets/github-logo.webp"></img>
                    </a>
                    <a href='https://www.linkedin.com/in/domingo-tundidor/'>
                        <img className='footer-contact-icon' src="/src/assets/LinkedIn-logo.png"></img>
                    </a>
                    <a href='mailto:domitundidor@gmail.com'>
                        <img className='footer-contact-icon'></img>
                    </a>
                </div>
        </section>
    )
}