import UserHandler from "./handler";
import { Plugin } from "@hapi/hapi"
import routes from "./routes";
import { Container } from "instances-container";

const userPlugin: Plugin<{ container: Container }> = {
  name: 'user',
  register: (srv, { container }) => {
    const handler = new UserHandler(container)
    srv.route(routes(handler))
  }
}

export default userPlugin
