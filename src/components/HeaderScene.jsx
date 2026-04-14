import React, { useEffect, useState } from "react";
import SimpleLineChart from "./SimpleLineChart";

/** Matches `css/styles.css` — `.flygraph { animation: 10s linear flygraphs }` */
const FLYGRAPH_DURATION_MS = 10000;

export default function HeaderScene({ introStep, setIntroStep, pieHover, setPieHover }) {
  const [planeFlownAway, setPlaneFlownAway] = useState(false);
  const showIntroChart = introStep <= 1;

  useEffect(() => {
    if (introStep === 0) setPlaneFlownAway(false);
  }, [introStep]);

  useEffect(() => {
    if (introStep !== 1) return undefined;
    const id = window.setTimeout(() => setPlaneFlownAway(true), FLYGRAPH_DURATION_MS);
    return () => window.clearTimeout(id);
  }, [introStep]);

  const showPlane =
    introStep === 0 || (introStep === 1 && !planeFlownAway);

  const onPlaneAnimationEnd = (e) => {
    if (introStep === 1 && e.animationName === "flygraphs") {
      setPlaneFlownAway(true);
    }
  };

  return (
    <div className="header">
      <div className="bgpic">
        <img src="img/background.jpg" alt="Background" />
      </div>

      <div className="headertitle">
        <div className={`headline ${introStep > 0 ? "headline--left" : ""}`}>
          <h1>R E R O U T E D</h1>
          <h2>
            Data shows passengers being bumped off of flights is on the decline after United
            scandal
          </h2>
          <h3>By Grace Manthey</h3>
        </div>

        {showPlane && (
          <div
            className={`airplane ${introStep === 1 ? "flygraph" : ""}`}
            onAnimationEnd={onPlaneAnimationEnd}
          >
            <img src="img/plane.png" alt="Airplane" />
          </div>
        )}

        <button
          type="button"
          className={`arrow1 arrow-btn ${introStep === 0 ? "is-visible" : ""}`}
          onClick={() => setIntroStep(1)}
          aria-label="Show first panel"
        >
          <img src="img/arrowicon.png" alt="Arrow" />
        </button>

        <div className={`outergraph ${showIntroChart ? "is-visible" : ""}`}>
          <div className="graphtitle">
            <h3>Overall rates of bumped passengers on decline</h3>
          </div>
          <div className="chart1">
            <SimpleLineChart />
          </div>
        </div>

        <div className={`firsttext ${introStep === 1 ? "panel-visible" : ""}`}>
          <div className="firstline">
            <p>
              When security officers dragged a{" "}
              <a href="https://www.nytimes.com/2017/04/10/business/united-flight-passenger-dragged.html">
                United Airlines
              </a>{" "}
              passenger kicking and screaming off a flight in 2017, it turned into what{" "}
              <a href="https://www.businessinsider.com/visualized-the-impact-of-uniteds-pr-nightmare-2017-4">
                some called
              </a>{" "}
              a "PR nightmare."
            </p>
          </div>
          <div className="secondline">
            <p>
              Following the scandal, an Annenberg Media analysis of public quarterly reports from
              the{" "}
              <a href="https://www.transportation.gov/individuals/aviation-consumer-protection/air-travel-consumer-reports">
                U.S. Department of Transportation showed a decline in passengers being bumped off of
                flights.
              </a>
            </p>

            <p>
              After the scandal, the company's stocks dropped to a low of negative 4.3 percent two
              days into the crisis, according to{" "}
              <a href="https://www.businessinsider.com/visualized-the-impact-of-uniteds-pr-nightmare-2017-4">
                Business Insider.
              </a>{" "}
              It worked out to be about a $1 billion loss.
            </p>

            <p>
              So, United announced it would start{" "}
              <a href="http://www.latimes.com/business/la-fi-travel-briefcase-bumping-united-20170721-story.html">
                bumping fewer and fewer passengers
              </a>
              , and other airlines seemed to follow suit.
            </p>

            <p>
              Because even though the rate of bumping passengers wasn't large to begin with, the
              consequences for doing it wrong certainly were.
            </p>
          </div>
        </div>

        <button
          type="button"
          className={`arrow2 arrow-btn ${introStep === 1 ? "is-visible" : ""}`}
          onClick={() => setIntroStep(2)}
          aria-label="Go to second panel"
        >
          <img src="img/arrowicon.png" alt="Arrow" />
        </button>

        <button
          type="button"
          className={`backarrow2 arrow-btn ${introStep === 1 ? "is-visible" : ""}`}
          onClick={() => setIntroStep(0)}
          aria-label="Back to intro"
        >
          <img src="img/arrowicon.png" alt="Arrow" />
        </button>

        <div className={`outerpie ${introStep === 2 ? "is-visible" : ""}`}>
          <div className="piechart">
            <div className="hover">
              <p>Hover over the pie chart for more</p>
            </div>

            <div className="title">
              <div className={`voluntary ${pieHover === "big" ? "pie-active" : ""}`}>
                <p>Voluntary </p>
              </div>

              <div className="vs">
                <p>vs</p>
              </div>

              <div className={`involuntary ${pieHover === "small" ? "pie-active" : ""}`}>
                <p>involuntary</p>
              </div>

              <div className="bumping">
                <p>bumping of passengers</p>
              </div>
            </div>

            <div
              className="pctsmall"
              onMouseEnter={() => setPieHover("small")}
              onMouseLeave={() => setPieHover(null)}
            >
              <p> 6% </p>
            </div>

            <div
              className="pctbig"
              onMouseEnter={() => setPieHover("big")}
              onMouseLeave={() => setPieHover(null)}
            >
              <p> 94% </p>
            </div>

            <div
              className="bigpiece"
              onMouseEnter={() => setPieHover("big")}
              onMouseLeave={() => setPieHover(null)}
            >
              <img src="img/bigpiece.png" alt="94 percent piece" />
            </div>

            <div
              className="smallpiece"
              onMouseEnter={() => setPieHover("small")}
              onMouseLeave={() => setPieHover(null)}
            >
              <img src="img/smallpiece.png" alt="6 percent piece" />
            </div>

            <div className="source">
              <p>Source: U.S. Department of Transportation</p>
            </div>
          </div>
        </div>

        <div className="mobilepie">
          <img src="img/mobilepie.png" alt="Mobile pie chart" />
        </div>

        <div className={`secondtext ${introStep === 2 ? "panel-visible" : ""}`}>
          <div className="firstline">
            <p>
              Fewer than four out of 100,000 passengers were bumped involuntarily in the last two
              years, contributing to only six percent of the total number of passengers that were
              denied boarding, according the DOT data.
            </p>
          </div>
          <div className="secondline">
            <p>
              And the last two years saw about a 50 percent decrease in the rates of passengers
              denied boarding on flights, for passengers that both volunteered to be bumped and
              those that did not. For just involuntary bumping alone, rates decreased by about 63
              percent.
            </p>

            <p>
              According to Matthew Trujillo, an information tech support specialist at Alaska
              Airlines, airlines across the board implemented changes following the United scandal,
              like increased training regarding{" "}
              <a href="https://www.transportation.gov/individuals/aviation-consumer-protection/bumping-oversales?fbclid=IwAR3nu0RH5vtXfH4bPnHb2pu4yukKW0Kkpa8u7kSsCa24GcZXVczTPjlpccg">
                bumping and overselling regulations.
              </a>
            </p>
          </div>
        </div>

        <button
          type="button"
          className={`arrow3 arrow-btn ${introStep === 2 ? "is-visible" : ""}`}
          onClick={() => setIntroStep(3)}
          aria-label="Go to third panel"
        >
          <img src="img/arrowicon.png" alt="Arrow" />
        </button>

        <button
          type="button"
          className={`backarrow3 arrow-btn ${introStep === 2 ? "is-visible" : ""}`}
          onClick={() => setIntroStep(1)}
          aria-label="Back to first panel"
        >
          <img src="img/arrowicon.png" alt="Arrow" />
        </button>

        <div className={`thirdpage ${introStep === 3 ? "is-visible" : ""}`}>
          <button
            type="button"
            className={`backarrow4 arrow-btn ${introStep === 3 ? "is-visible" : ""}`}
            onClick={() => setIntroStep(2)}
            aria-label="Back to second panel"
          >
            <img src="img/arrowicon.png" alt="Arrow" />
          </button>

          <div className="thirdtext thirdtext-card">
            <div className="firstline">
              <p>
                Even though the number of overbooked flights isn't relatively large, overbooking
                flights is no accident. It's all driven by the airline's bottom line.
              </p>
            </div>
            <div className="secondline">
              <p>
                Airlines study flights from the year before to determine how many people typically
                don't show up, said Trujillo.
              </p>

              <p>
                From there, the airlines can decide how many seats they can oversell by, but they
                make money from all the people who buy the tickets, including the ones that are
                predicted not to show up.
              </p>

              <p>
                For example, if experts predict that two passengers will not show up for a flight,
                they cap flights at oversold by two. Assuming their prediction is right, the flight
                fills up. Then, two people don't show up, and "boom! You're good to go with a full
                flight!" said Trujillo.
              </p>
            </div>
          </div>

          <div className={`arrow4 ${introStep === 3 ? "is-visible" : ""}`}>
            <img src="img/arrowicon.png" alt="Arrow" />
          </div>
        </div>
      </div>
    </div>
  );
}
