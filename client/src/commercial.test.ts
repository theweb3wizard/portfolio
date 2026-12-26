import { describe, expect, it } from "vitest";
import { engagements, getInquiryContext } from "./commercial";
import { CLIENT_ROUTE_META } from "../../shared/routeMeta";
import { ROUTE_META } from "../../server/meta";

describe("sales foundation", () => {
  it("uses the approved engagement prices", () => {
    expect(engagements.map((e) => e.priceLabel)).toEqual([
      "Starting from $750",
      "Starting from $2,000",
      "Starting from $5,000",
      "Starting from $750/month",
    ]);
  });
  it("prefills a direct or legacy inquiry route from the search string", () => {
    expect(getInquiryContext("type=integration-sprint").initialType).toBe("integration-sprint");
    expect(getInquiryContext("?type=ai-agent-solana-engineering").initialType).toBe("integration-sprint");
    expect(getInquiryContext("type=product-build").initialType).toBe("product-build");
    expect(getInquiryContext("type=embedded").initialType).toBe("embedded");
    expect(getInquiryContext("intent=fit-call").isFitCall).toBe(true);
    expect(getInquiryContext("type=unknown").initialType).toBe("not-sure");
  });
  it("keeps client and static metadata aligned on the main service pages", () => {
    for (const path of ["/", "/services", "/about", "/hire-khalid"]) {
      expect(CLIENT_ROUTE_META[path].title).toEqual(ROUTE_META[path].title);
      expect(CLIENT_ROUTE_META[path].description).toEqual(ROUTE_META[path].description);
    }
    expect(ROUTE_META["/"].title).toContain("Payment");
  });
});
