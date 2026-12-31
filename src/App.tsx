import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Home from '@/pages/Home'
import { Meta } from '@/components/Meta'
import { ScrollToTop } from '@/components/ScrollToTop'
import { Toaster } from '@/components/ui/sonner'

// Routes are code-split so the first paint carries only the landing page.
const Work = lazy(() => import('@/pages/Work'))
const Contact = lazy(() => import('@/pages/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  return (
    <>
      <Suspense fallback={<div className="px-gutter py-24 text-sm text-muted-foreground">Loading…</div>}>
        <ScrollToTop />
        <Routes>
          <Route
            index
            element={
              <>
                <Meta
                  title="Ashish Kamal — short-form video editor for Reels, TikTok and Shorts"
                  description="Ashish Kamal turns raw footage into Reels, TikToks and YouTube Shorts built to hold attention: hook-driven edits, captions by hand, and a first cut back within 24–48 hours."
                />
                <Home />
              </>
            }
          />
          <Route
            path="/work"
            element={
              <>
                <Meta
                  title="Work — short-form edits by Ashish Kamal"
                  description="Browse nine video edits by Ashish Kamal, including behind-the-scenes films, creator reels, and gaming intros. Preview the cuts and open each video on YouTube."
                />
                <Work />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Meta
                  title="Start a project — send your clips to Ashish Kamal"
                  description="Tell Ashish how much footage you have, the account it is for and the deadline. First cuts come back within one working day."
                />
                <Contact />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <Meta title="Page not found — Ashish Kamal" description="This page is not part of the reel. Head back to the home page." />
                <NotFound />
              </>
            }
          />
        </Routes>
      </Suspense>
      <Toaster position="bottom-center" theme="dark" />
      <Analytics />
      <SpeedInsights />
    </>
  )
}
