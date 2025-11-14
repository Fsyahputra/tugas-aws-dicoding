import AuthHandler from "./handler";
import routes from "./routes";
import { Plugin } from "@hapi/hapi";
import { Container } from "instances-container";

const authPlugin: Plugin<{ container: Container }> = {
  name: 'authentications',
  register: async (srv, { container }) => {
    const handler = new AuthHandler(container)
    srv.route(routes(handler))
  }
}

export default authPlugin
