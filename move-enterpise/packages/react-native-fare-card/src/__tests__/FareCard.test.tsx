import React from "react";
import renderer from "react-test-renderer";

import { FareCard } from "../FareCard";

describe("FareCard", () => {
  it("renders the active wallet snapshot", () => {
    const tree = renderer
      .create(
        <FareCard
          riderName="Ada N."
          balance="NGN 4,250"
          activeProduct="7-Day Unlimited"
          routeName="Blue Line"
          cardId="TP-4402-188"
          expiresAt="18 Apr 2026"
          lastTapAt="Today, 08:14"
          status="active"
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});
