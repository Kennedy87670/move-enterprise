import React from "react";
import renderer from "react-test-renderer";

import { TripTimeline } from "../TripTimeline";

describe("TripTimeline", () => {
  it("renders trip progress snapshot", () => {
    const tree = renderer
      .create(
        <TripTimeline
          items={[
            { id: "1", stopName: "Mile 2", timeLabel: "08:00", state: "completed" },
            { id: "2", stopName: "Orile", timeLabel: "08:09", state: "current" },
            { id: "3", stopName: "Marina", timeLabel: "08:24", state: "upcoming" }
          ]}
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});
