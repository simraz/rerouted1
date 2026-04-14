import React from "react";

export default function GraphSections({ refs, activeGraph }) {
  return (
    <>
      <div className="section2" ref={refs.section2Ref}>
        <div className="fourthtext">
          <div className="secondline">
            <p>
              Smaller airlines have fewer flights per day, so they usually have fewer volunteers
              to bump to the next flight, which could be hours after their original one, said
              Trujillo.
            </p>
            <p>
              That could account for higher involuntary rates for <a className="frontier">Frontier</a>,{" "}
              <a className="jetblue">Jetblue</a> and <a className="spirit">Spirit</a>.
            </p>
          </div>
        </div>

        <div className={`allgraphs graph0 ${activeGraph === 0 ? "is-visible" : ""}`}>
          <h1>Rates of involuntary bumping over the past two years</h1>
          <img src="img/graph0.png" alt="Graph 0" />
        </div>

        <div className={`allgraphs graph1 ${activeGraph === 1 ? "is-visible" : ""}`}>
          <h1>Rates of involuntary bumping over the past two years</h1>
          <img src="img/graph1.png" alt="Graph 1" />
        </div>
      </div>

      <div className="section3" ref={refs.section3Ref}>
        <div className="fifthtext">
          <div className="secondline">
            <p>
              <a className="delta">Delta</a> airlines has a lower rate of bumping passengers
              involuntarily off of flights because it's one of the largest airlines with nearly 435
              million passengers per quarter.
            </p>
            <p>As a larger airline, it has a lower rate of involuntary bumping.</p>
          </div>
        </div>

        <div className={`allgraphs graph2 ${activeGraph === 2 ? "is-visible" : ""}`}>
          <h1>Rates of involuntary bumping over the past two years</h1>
          <img src="img/graph2.png" alt="Graph 2" />
        </div>
      </div>

      <div className="section4" ref={refs.section4Ref}>
        <div className="sixthtext">
          <div className="secondline">
            <p>
              But it has a high rate of bumping passengers overall. Most of them are voluntary.
              Trujillo said that because larger airlines have more flights, passengers are more
              likely to volunteer to be bumped to a later flight.
            </p>
          </div>
        </div>

        <div className={`allgraphs graph3 ${activeGraph === 3 ? "is-visible" : ""}`}>
          <h1>Rates of involuntary and voluntary bumping over the past two years</h1>
          <img src="img/graph3.png" alt="Graph 3" />
        </div>
      </div>

      <div className="section5" ref={refs.section5Ref}>
        <div className="seventhtext">
          <div className="secondline">
            <p>
              Airlines don't allow all flights to be overbooked. Flights to destination areas like
              Hawaii are almost never oversold. Passengers are usually going on vacation, so those
              flights rarely have no-shows, and airlines want to make sure that passengers going on
              vacation have as smooth an experience as possible. This explains why rates of
              voluntary and involuntary bumping on <a className="hawaiian">Hawaiian</a> Airlines are
              so low in comparison to other airlines, said Trujillo.
            </p>
          </div>
        </div>

        <div className={`allgraphs graph4 ${activeGraph === 4 ? "is-visible" : ""}`}>
          <h1>Rates of involuntary and voluntary bumping over the past two years</h1>
          <img src="img/graph4.png" alt="Graph 4" />
        </div>
      </div>

      <div className="section6" ref={refs.section6Ref}>
        <div className="eighthtext">
          <div className="secondline">
            <p>
              "There's always someone who is angry," Trujillo said about telling passengers they
              will be bumped off of their flight. "But usually when we give them a check for $1,500
              they're like 'okay!' and they're on their way."
            </p>

            <p>
              While airlines are probably{" "}
              <a href="https://www.travelandleisure.com/airlines-airports/overbooking-passengers-united-airlines-legal">
                not going to give up overbooking
              </a>{" "}
              flights anytime soon, they do seem to be under consumer pressure to better handle the
              process.
            </p>
          </div>
        </div>

        <div className={`allgraphs graph5 ${activeGraph === 5 ? "is-visible" : ""}`}>
          <h1>Rates of involuntary and voluntary bumping over the past two years</h1>
          <img src="img/graph5.png" alt="Graph 5" />
        </div>
      </div>
    </>
  );
}
