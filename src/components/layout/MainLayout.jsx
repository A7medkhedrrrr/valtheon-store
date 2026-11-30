import Nav from '../navbar/Nav'
import Footer from '../footer/Footer'
import Toast from '../toast/Toast'

function MainLayout({ children }) {
  return (
    <div className="app-container">
      <Nav />
      <main className="main-content" style={{ minHeight: '75vh' }}>
        {children}
      </main>
      <Footer />
      <Toast />
    </div>
  )
}

export default MainLayout
