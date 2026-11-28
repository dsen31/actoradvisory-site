import { serveResource } from "../../serve-resource";

export function GET(request: Request) {
  return serveResource(request, "app/provider-guides/finding-a-cybersecurity-provider.html");
}
