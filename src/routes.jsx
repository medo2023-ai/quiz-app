import { Router, Route, RootRoute, Outlet, Navigate } from '@tanstack/react-router'
import Pagestart from './compentents/Start'
import Quizpage from './compentents/quizpage'
const rootRoute = new RootRoute({
  component: () => <Outlet />
})

const redirectRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => <Navigate to="/home" />
})

const startPage = new Route({
  getParentRoute: () => rootRoute,
  path: '/home',
  component: Pagestart,
})
const quizPage = new Route({
  getParentRoute: () => rootRoute,
  path: '/quiz/$subject',
  component: Quizpage,
})

const routeTree = rootRoute.addChildren([redirectRoute, startPage, quizPage])

export const router = new Router({ routeTree })
