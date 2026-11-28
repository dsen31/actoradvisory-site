import { serveResource } from "../../serve-resource";

export function GET(request: Request) {
  return serveResource(request, "app/provider-guides/how-to-find-the-right-technology-provider.html");
}
