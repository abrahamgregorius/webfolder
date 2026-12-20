import { lazy, Suspense, useEffect, useState } from "react";
import Home from "./pages/Home";
import useLenis from "./hooks/useLenis.js";

const Projects = lazy(() => import('./pages/Projects'))
const Achievements = lazy(() => import('./pages/Achievements'))
const Experiences = lazy(() => import('./pages/Experiences'))
const Blog = lazy(() => import('./pages/Blog'))

const routes = {
  '/projects': Projects,
  '/achievements': Achievements,
  '/experiences': Experiences,
}

function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return path
}

function App() {
  useLenis()
  const path = usePath()
  if (path === '/blog' || path.startsWith('/blog/')) {
    return (
      <Suspense fallback={null}>
        <Blog />
      </Suspense>
    )
  }
  const Page = routes[path]
  if (!Page) return <Home />
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}

export default App
