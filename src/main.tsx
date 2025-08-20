import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'

const MainPage = lazy(() => import('./MainPage')
  .then(module =>
    new Promise<typeof module>(resolve => setTimeout(() => resolve(module), 5000))
  )
)
const DetailPage = lazy(() => import('./DetailPage')
  .then(module =>
    new Promise<typeof module>(resolve => setTimeout(() => resolve(module), 5000))
  )
)

const router = createBrowserRouter([
  {
    path: "/",
    element:
      <Suspense key="main-page" fallback={<h1>메인 페이지 로딩 중...</h1>}>
        <MainPage />
      </Suspense>
  },
  {
    path: "/detail",
    element:
      <Suspense key="detail-page" fallback={<h1>디테일 페이지 로딩 중...</h1>}>
        <DetailPage />
      </Suspense>
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
