/* eslint-disable */
// @ts-nocheck
// Generated-style TanStack Router route tree. Run the router generator after dependencies are installed.
import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as ApiCenterRouteImport } from './routes/api-center'
import { Route as CoursesRouteImport } from './routes/courses'
import { Route as CoursesSlugRouteImport } from './routes/courses.$slug'
import { Route as CommunicationRouteImport } from './routes/communication'
import { Route as FeedbackRouteImport } from './routes/feedback'
import { Route as KnowledgeRouteImport } from './routes/knowledge'
import { Route as CurrentAffairsRouteImport } from './routes/current-affairs'
import { Route as OfflineStudyRouteImport } from './routes/offline-study'
import { Route as InstallRouteImport } from './routes/install'
import { Route as ApiCurrentAffairsRouteImport } from './routes/api/current-affairs'
import { Route as PlanRouteImport } from './routes/plan'
import { Route as AboutRouteImport } from './routes/about'
import { Route as AccountRouteImport } from './routes/account'
import { Route as AdminRouteImport } from './routes/admin'
import { Route as CoachRouteImport } from './routes/coach'
import { Route as DrillRouteImport } from './routes/drill'
import { Route as LearnRouteImport } from './routes/learn'
import { Route as LearnSlugRouteImport } from './routes/learn.$slug'
import { Route as LoginRouteImport } from './routes/login'
import { Route as MoreRouteImport } from './routes/more'
import { Route as PhysicalRouteImport } from './routes/physical'
import { Route as PiqRouteImport } from './routes/piq'
import { Route as PracticeRouteImport } from './routes/practice'
import { Route as ProgressRouteImport } from './routes/progress'
import { Route as ApiAuthSplatRouteImport } from './routes/api/auth/$'

const IndexRoute = IndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => rootRouteImport } as any)
const ApiCenterRoute = ApiCenterRouteImport.update({ id: '/api-center', path: '/api-center', getParentRoute: () => rootRouteImport } as any)
const CoursesRoute = CoursesRouteImport.update({ id: '/courses', path: '/courses', getParentRoute: () => rootRouteImport } as any)
const CommunicationRoute = CommunicationRouteImport.update({ id: '/communication', path: '/communication', getParentRoute: () => rootRouteImport } as any)
const CoursesSlugRoute = CoursesSlugRouteImport.update({ id: '/$slug', path: '/$slug', getParentRoute: () => CoursesRoute } as any)
const FeedbackRoute = FeedbackRouteImport.update({ id: '/feedback', path: '/feedback', getParentRoute: () => rootRouteImport } as any)
const KnowledgeRoute = KnowledgeRouteImport.update({ id: '/knowledge', path: '/knowledge', getParentRoute: () => rootRouteImport } as any)
const CurrentAffairsRoute = CurrentAffairsRouteImport.update({ id: '/current-affairs', path: '/current-affairs', getParentRoute: () => rootRouteImport } as any)
const OfflineStudyRoute = OfflineStudyRouteImport.update({ id: '/offline-study', path: '/offline-study', getParentRoute: () => rootRouteImport } as any)
const InstallRoute = InstallRouteImport.update({ id: '/install', path: '/install', getParentRoute: () => rootRouteImport } as any)
const ApiCurrentAffairsRoute = ApiCurrentAffairsRouteImport.update({ id: '/api/current-affairs', path: '/api/current-affairs', getParentRoute: () => rootRouteImport } as any)
const PlanRoute = PlanRouteImport.update({ id: '/plan', path: '/plan', getParentRoute: () => rootRouteImport } as any)
const AboutRoute = AboutRouteImport.update({ id: '/about', path: '/about', getParentRoute: () => rootRouteImport } as any)
const AccountRoute = AccountRouteImport.update({ id: '/account', path: '/account', getParentRoute: () => rootRouteImport } as any)
const AdminRoute = AdminRouteImport.update({ id: '/admin', path: '/admin', getParentRoute: () => rootRouteImport } as any)
const CoachRoute = CoachRouteImport.update({ id: '/coach', path: '/coach', getParentRoute: () => rootRouteImport } as any)
const DrillRoute = DrillRouteImport.update({ id: '/drill', path: '/drill', getParentRoute: () => rootRouteImport } as any)
const LearnRoute = LearnRouteImport.update({ id: '/learn', path: '/learn', getParentRoute: () => rootRouteImport } as any)
const LearnSlugRoute = LearnSlugRouteImport.update({ id: '/$slug', path: '/$slug', getParentRoute: () => LearnRoute } as any)
const LoginRoute = LoginRouteImport.update({ id: '/login', path: '/login', getParentRoute: () => rootRouteImport } as any)
const MoreRoute = MoreRouteImport.update({ id: '/more', path: '/more', getParentRoute: () => rootRouteImport } as any)
const PhysicalRoute = PhysicalRouteImport.update({ id: '/physical', path: '/physical', getParentRoute: () => rootRouteImport } as any)
const PiqRoute = PiqRouteImport.update({ id: '/piq', path: '/piq', getParentRoute: () => rootRouteImport } as any)
const PracticeRoute = PracticeRouteImport.update({ id: '/practice', path: '/practice', getParentRoute: () => rootRouteImport } as any)
const ProgressRoute = ProgressRouteImport.update({ id: '/progress', path: '/progress', getParentRoute: () => rootRouteImport } as any)
const ApiAuthSplatRoute = ApiAuthSplatRouteImport.update({ id: '/api/auth/$', path: '/api/auth/$', getParentRoute: () => rootRouteImport } as any)

interface CoursesRouteChildren { CoursesSlugRoute: typeof CoursesSlugRoute }
const CoursesRouteChildren: CoursesRouteChildren = { CoursesSlugRoute }
const CoursesRouteWithChildren = CoursesRoute._addFileChildren(CoursesRouteChildren)
interface LearnRouteChildren { LearnSlugRoute: typeof LearnSlugRoute }
const LearnRouteChildren: LearnRouteChildren = { LearnSlugRoute }
const LearnRouteWithChildren = LearnRoute._addFileChildren(LearnRouteChildren)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/account': typeof AccountRoute
  '/admin': typeof AdminRoute
  '/api-center': typeof ApiCenterRoute
  '/coach': typeof CoachRoute
  '/communication': typeof CommunicationRoute
  '/courses': typeof CoursesRouteWithChildren
  '/courses/$slug': typeof CoursesSlugRoute
  '/drill': typeof DrillRoute
  '/feedback': typeof FeedbackRoute
  '/knowledge': typeof KnowledgeRoute
  '/current-affairs': typeof CurrentAffairsRoute
  '/api/current-affairs': typeof ApiCurrentAffairsRoute
  '/learn': typeof LearnRouteWithChildren
  '/learn/$slug': typeof LearnSlugRoute
  '/login': typeof LoginRoute
  '/more': typeof MoreRoute
  '/offline-study': typeof OfflineStudyRoute
  '/install': typeof InstallRoute
  '/physical': typeof PhysicalRoute
  '/piq': typeof PiqRoute
  '/plan': typeof PlanRoute
  '/practice': typeof PracticeRoute
  '/progress': typeof ProgressRoute
  '/api/auth/$': typeof ApiAuthSplatRoute
}
export interface FileRoutesByTo extends FileRoutesByFullPath {}
export interface FileRoutesById {
  __root__: typeof rootRouteImport
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/account': typeof AccountRoute
  '/admin': typeof AdminRoute
  '/api-center': typeof ApiCenterRoute
  '/coach': typeof CoachRoute
  '/communication': typeof CommunicationRoute
  '/courses': typeof CoursesRouteWithChildren
  '/courses/$slug': typeof CoursesSlugRoute
  '/drill': typeof DrillRoute
  '/feedback': typeof FeedbackRoute
  '/knowledge': typeof KnowledgeRoute
  '/current-affairs': typeof CurrentAffairsRoute
  '/api/current-affairs': typeof ApiCurrentAffairsRoute
  '/learn': typeof LearnRouteWithChildren
  '/learn/$slug': typeof LearnSlugRoute
  '/login': typeof LoginRoute
  '/more': typeof MoreRoute
  '/offline-study': typeof OfflineStudyRoute
  '/install': typeof InstallRoute
  '/physical': typeof PhysicalRoute
  '/piq': typeof PiqRoute
  '/plan': typeof PlanRoute
  '/practice': typeof PracticeRoute
  '/progress': typeof ProgressRoute
  '/api/auth/$': typeof ApiAuthSplatRoute
}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths: keyof FileRoutesByFullPath
  fileRoutesByTo: FileRoutesByTo
  to: keyof FileRoutesByTo
  id: keyof FileRoutesById
  fileRoutesById: FileRoutesById
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  ApiCenterRoute: typeof ApiCenterRoute
  CoursesRoute: typeof CoursesRouteWithChildren
  FeedbackRoute: typeof FeedbackRoute
  KnowledgeRoute: typeof KnowledgeRoute
  CurrentAffairsRoute: typeof CurrentAffairsRoute
  ApiCurrentAffairsRoute: typeof ApiCurrentAffairsRoute
  PlanRoute: typeof PlanRoute
  AboutRoute: typeof AboutRoute
  AccountRoute: typeof AccountRoute
  AdminRoute: typeof AdminRoute
  CoachRoute: typeof CoachRoute
  CommunicationRoute: typeof CommunicationRoute
  DrillRoute: typeof DrillRoute
  LearnRoute: typeof LearnRouteWithChildren
  LoginRoute: typeof LoginRoute
  MoreRoute: typeof MoreRoute
  OfflineStudyRoute: typeof OfflineStudyRoute
  InstallRoute: typeof InstallRoute
  PhysicalRoute: typeof PhysicalRoute
  PiqRoute: typeof PiqRoute
  PracticeRoute: typeof PracticeRoute
  ProgressRoute: typeof ProgressRoute
  ApiAuthSplatRoute: typeof ApiAuthSplatRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': { id: '/'; path: '/'; fullPath: '/'; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport }
    '/api-center': { id: '/api-center'; path: '/api-center'; fullPath: '/api-center'; preLoaderRoute: typeof ApiCenterRouteImport; parentRoute: typeof rootRouteImport }
    '/courses': { id: '/courses'; path: '/courses'; fullPath: '/courses'; preLoaderRoute: typeof CoursesRouteImport; parentRoute: typeof rootRouteImport }
    '/courses/$slug': { id: '/courses/$slug'; path: '/$slug'; fullPath: '/courses/$slug'; preLoaderRoute: typeof CoursesSlugRouteImport; parentRoute: typeof CoursesRoute }
    '/feedback': { id: '/feedback'; path: '/feedback'; fullPath: '/feedback'; preLoaderRoute: typeof FeedbackRouteImport; parentRoute: typeof rootRouteImport }
    '/knowledge': { id: '/knowledge'; path: '/knowledge'; fullPath: '/knowledge'; preLoaderRoute: typeof KnowledgeRouteImport; parentRoute: typeof rootRouteImport }
    '/current-affairs': { id: '/current-affairs'; path: '/current-affairs'; fullPath: '/current-affairs'; preLoaderRoute: typeof CurrentAffairsRouteImport; parentRoute: typeof rootRouteImport }
    '/api/current-affairs': { id: '/api/current-affairs'; path: '/api/current-affairs'; fullPath: '/api/current-affairs'; preLoaderRoute: typeof ApiCurrentAffairsRouteImport; parentRoute: typeof rootRouteImport }
    '/plan': { id: '/plan'; path: '/plan'; fullPath: '/plan'; preLoaderRoute: typeof PlanRouteImport; parentRoute: typeof rootRouteImport }
    '/about': { id: '/about'; path: '/about'; fullPath: '/about'; preLoaderRoute: typeof AboutRouteImport; parentRoute: typeof rootRouteImport }
    '/account': { id: '/account'; path: '/account'; fullPath: '/account'; preLoaderRoute: typeof AccountRouteImport; parentRoute: typeof rootRouteImport }
    '/admin': { id: '/admin'; path: '/admin'; fullPath: '/admin'; preLoaderRoute: typeof AdminRouteImport; parentRoute: typeof rootRouteImport }
    '/coach': { id: '/coach'; path: '/coach'; fullPath: '/coach'; preLoaderRoute: typeof CoachRouteImport; parentRoute: typeof rootRouteImport }
    '/communication': { id: '/communication'; path: '/communication'; fullPath: '/communication'; preLoaderRoute: typeof CommunicationRouteImport; parentRoute: typeof rootRouteImport }
    '/drill': { id: '/drill'; path: '/drill'; fullPath: '/drill'; preLoaderRoute: typeof DrillRouteImport; parentRoute: typeof rootRouteImport }
    '/learn': { id: '/learn'; path: '/learn'; fullPath: '/learn'; preLoaderRoute: typeof LearnRouteImport; parentRoute: typeof rootRouteImport }
    '/learn/$slug': { id: '/learn/$slug'; path: '/$slug'; fullPath: '/learn/$slug'; preLoaderRoute: typeof LearnSlugRouteImport; parentRoute: typeof LearnRoute }
    '/login': { id: '/login'; path: '/login'; fullPath: '/login'; preLoaderRoute: typeof LoginRouteImport; parentRoute: typeof rootRouteImport }
    '/more': { id: '/more'; path: '/more'; fullPath: '/more'; preLoaderRoute: typeof MoreRouteImport; parentRoute: typeof rootRouteImport }
    '/offline-study': { id: '/offline-study'; path: '/offline-study'; fullPath: '/offline-study'; preLoaderRoute: typeof OfflineStudyRouteImport; parentRoute: typeof rootRouteImport }
    '/install': { id: '/install'; path: '/install'; fullPath: '/install'; preLoaderRoute: typeof InstallRouteImport; parentRoute: typeof rootRouteImport }
    '/physical': { id: '/physical'; path: '/physical'; fullPath: '/physical'; preLoaderRoute: typeof PhysicalRouteImport; parentRoute: typeof rootRouteImport }
    '/piq': { id: '/piq'; path: '/piq'; fullPath: '/piq'; preLoaderRoute: typeof PiqRouteImport; parentRoute: typeof rootRouteImport }
    '/practice': { id: '/practice'; path: '/practice'; fullPath: '/practice'; preLoaderRoute: typeof PracticeRouteImport; parentRoute: typeof rootRouteImport }
    '/progress': { id: '/progress'; path: '/progress'; fullPath: '/progress'; preLoaderRoute: typeof ProgressRouteImport; parentRoute: typeof rootRouteImport }
    '/api/auth/$': { id: '/api/auth/$'; path: '/api/auth/$'; fullPath: '/api/auth/$'; preLoaderRoute: typeof ApiAuthSplatRouteImport; parentRoute: typeof rootRouteImport }
  }
}

const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  ApiCenterRoute,
  CoursesRoute: CoursesRouteWithChildren,
  FeedbackRoute,
  KnowledgeRoute,
  CurrentAffairsRoute,
  ApiCurrentAffairsRoute,
  PlanRoute,
  AboutRoute,
  AccountRoute,
  AdminRoute,
  CoachRoute,
  CommunicationRoute,
  DrillRoute,
  LearnRoute: LearnRouteWithChildren,
  LoginRoute,
  MoreRoute,
  OfflineStudyRoute,
  InstallRoute,
  PhysicalRoute,
  PiqRoute,
  PracticeRoute,
  ProgressRoute,
  ApiAuthSplatRoute,
}
export const routeTree = rootRouteImport._addFileChildren(rootRouteChildren)._addFileTypes<FileRouteTypes>()

import type { getRouter } from './router.tsx'
import type { createStart } from '@tanstack/react-start'
declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
  }
}
