/** The site's Worker. It answers the contact form; every other address is a static file. */
import { handleContact, type ContactEnv } from './contact';

interface Env extends ContactEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    // A request that matches no file can also land here. The assets binding answers it with the 404 page.
    return pathname === '/api/contact' ? handleContact(request, env) : env.ASSETS.fetch(request);
  },
};
