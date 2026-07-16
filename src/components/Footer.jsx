import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>&copy; {year} Vikrant Pal. All rights reserved.</span>
        <span className="footer__built">Built with React &amp; Vite</span>
      </div>
    </footer>
  )
}

export default Footer
