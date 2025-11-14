import { ServerRoute } from "@hapi/hapi";
import AuthHandler from "./handler";

const routes = (handler: AuthHandler): ServerRoute[] => {
  return [
    {
      method: 'POST',
      path: '/authentications',
      handler: handler.postAuthHandler,
    },
    {
      method: 'PUT',
      path: '/authentications',
      handler: handler.putAuthHandler,
    },
    {
      method: 'DELETE',
      path: '/authentications',
      handler: handler.deleteAuthHandler,
    },
  ]
}


export default routes
