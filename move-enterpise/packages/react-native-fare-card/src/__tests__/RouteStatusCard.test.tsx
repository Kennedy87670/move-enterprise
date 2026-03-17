import React from "react";
import renderer from "react-test-renderer";

import { RouteStatusCard } from "../RouteStatusCard";

describe("RouteStatusCard", () => {
  it("renders boarding state snapshot", () => {
    const tree = renderer
      .create(
        <RouteStatusCard
          routeName="Blue Line"
          direction="Westbound to Marina"
          nextArrival="4 min"
          platformLabel="Platform 2"
          serviceStatus="boarding"
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});
