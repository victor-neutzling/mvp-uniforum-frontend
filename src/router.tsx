import { lazy } from "react"
import { createBrowserRouter } from "react-router"

const Login = lazy(() => import("./pages/login"))
const Frontpage = lazy(() => import("./pages/frontpage"))
const Community = lazy(() => import("./pages/community"))
const Post = lazy(() => import("./pages/post"))
const CreatePost = lazy(() => import("./pages/create-post"))

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/home",
    element: <Frontpage />,
  },
  {
    path: "/community",
    element: <Community />,
  },
  {
    path: "/post",
    element: <Post />,
  },
  {
    path: "/create",
    element: <CreatePost />,
  },
])
