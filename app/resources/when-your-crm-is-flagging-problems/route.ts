import { serveResource } from "../../serve-resource";

export function GET(request: Request) {
  return serveResource(request, "app/provider-guides/when-your-crm-is-flagging-problems.html");
}
