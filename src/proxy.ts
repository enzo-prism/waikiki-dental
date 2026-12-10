import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  nonProductionRobotsTxt,
  robotsNoindexHeader,
  shouldServeDisallowAllRobots,
} from "@/lib/indexable-host";

/**
 * Production `robots.ts` is a static metadata route, so the production
 * deployment would otherwise serve the indexable robots.txt on every host,
 * including `*.vercel.app`. Intercept only that file on non-production hosts.
 * `X-Robots-Tag` for every other path is set in `next.config.ts`.
 */
export function proxy(request: NextRequest) {
  if (!shouldServeDisallowAllRobots(request.nextUrl.pathname, request.headers.get("host"))) {
    return NextResponse.next();
  }

  return new NextResponse(nonProductionRobotsTxt, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": robotsNoindexHeader,
    },
  });
}

export const config = {
  matcher: ["/robots.txt"],
};
