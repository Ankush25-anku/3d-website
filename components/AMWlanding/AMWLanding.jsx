"use client";

import "../AMWlanding/AMWlanding.css";

export default function AMWLanding() {
  return (
    <>
      <div className="hero-img">
        <img src="/hero.jpeg" alt="" />
      </div>

      <div className="container">
        <div className="cols">
          <div className="col col-left">
            <div className="copy">
              <div className="header">Editorial - 2023</div>

              <div className="sub-header">
                A new collection of outdoor photography
              </div>

              <div className="img-wrapper">
                <img src="/header.jpg" alt="" />
              </div>

              <div className="info">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
                quia quas consequuntur quam eveniet rerum facere! Odio, unde
                minima? Commodi dolorem est veniam atque.
              </div>

              <div className="footer">
                <div className="footer-item">check social media</div>

                <div className="footer-item">
                  <img
                    src="https://storage.googleapis.com/studio-design-asset-files/projects/BXaxK3jMq7/s-61x9_2c6bd15e-43e5-4ebf-bf39-a6ff23fb93dd.svg"
                    alt=""
                  />
                </div>

                <div className="footer-item">get started</div>
              </div>
            </div>
          </div>

          <div className="col col-right">
            <div className="header">
              Emotion <br />
              from the <br />
              photo day <br />
              No.8
            </div>
          </div>
        </div>
      </div>

      <nav>
        <div className="nav-items">
          <div className="nav-item">
            <a href="#">starting presentation</a>
          </div>

          <div className="nav-item">
            <a href="#">collections</a>
          </div>
        </div>

        <div className="nav-items">
          <div className="nav-item">
            <a href="#" id="logo">
              amw-soon &copy;
            </a>
          </div>
        </div>

        <div className="nav-items">
          <div className="nav-item">
            <a href="#">branding universal</a>
          </div>

          <div className="nav-item">
            <a href="#">contact models</a>
          </div>
        </div>
      </nav>

      <div className="loader-text-wrapper block">
        <h1 className="loader-text">amw-soon</h1>
      </div>

      <div className="revealer"></div>

      <div className="pre-loader block">
        <div className="loader-wrapper">
          <div className="loader"></div>
        </div>
      </div>
    </>
  );
}
