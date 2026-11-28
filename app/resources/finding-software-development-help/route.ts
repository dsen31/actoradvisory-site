import { serveResource } from "../../serve-resource";

export function GET(request: Request) {
  return serveResource(request, "app/provider-guides/finding-software-development-help.html");
}
