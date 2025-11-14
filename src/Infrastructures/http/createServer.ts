import { loadEnv } from "../utils";
loadEnv()
import { Container } from "instances-container";
import Hapi, { Lifecycle } from "@hapi/hapi"
import userPlugin from "../../Interfaces/http/api/user";
import authPlugin from "../../Interfaces/http/api/auth";
import ClientError from "../../Commons/ClientError";

const createServer = async (container: Container): Promise<Lifecycle.ReturnValue> => {
  const srv = Hapi.server(
    {
      host: process.env.HOST!,
      port: process.env.PORT!
    }
  )

  await srv.register([
    {
      plugin: userPlugin,
      options: { container }
    },
    {
      plugin: authPlugin,
      options: { container }
    }
  ])
  srv.ext('onPreResponse', (request, h) => {
    // mendapatkan konteks response dari request
    const { response } = request;

    if (response instanceof Error) {
      // bila response tersebut error, tangani sesuai kebutuhan
      const translatedError = DomainErrorTranslator.translate(response);

      // penanganan client error secara internal.
      if (translatedError instanceof ClientError) {
        const newResponse = h.response({
          status: 'fail',
          message: translatedError.message,
        });
        newResponse.code(translatedError.statusCode);
        return newResponse;
      }

      // mempertahankan penanganan client error oleh hapi secara native, seperti 404, etc.
      if (!translatedError.isServer) {
        return h.continue;
      }

      // penanganan server error sesuai kebutuhan
      const newResponse = h.response({
        status: 'error',
        message: 'terjadi kegagalan pada server kami',
      });
      newResponse.code(500);
      return newResponse;
    }

    return h.continue;
  });

  return srv;

}
