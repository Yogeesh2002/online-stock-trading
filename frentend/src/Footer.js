import React from "react";

function Footer() {
  return (
    <div style={{ backgroundColor: "#fafafa", padding: "40px 60px" }}>
      
      <style>
        {`
          .footer a {
            text-decoration: none;
            color: inherit;
          }
        `}
      </style>

      <div className="row footer">
        <div className="col-md-3">
          <img
            src="media/images/logo.svg"
            alt="Zerodha Logo"
            style={{ width: "30%", marginBottom: "10px" }}
          />
          <p style={{ fontSize: "14px", color: "#555" }}>
            © 2010 - 2025, Zerodha Broking Ltd. All rights reserved.
          </p>
        </div>

        <div className="col-md-2">
          <h6><b>Account</b></h6>
          <a href="#">Open demat account</a><br />
          <a href="#">Minor demat account</a><br />
          <a href="#">NRI demat account</a><br />
          <a href="#">Commodity</a><br />
          <a href="#">Dematerialisation</a><br />
          <a href="#">Fund transfer</a><br />
          <a href="#">MTF</a><br />
          <a href="#">Referral program</a>
        </div>

        <div className="col-md-2">
          <h6><b>Support</b></h6>
          <a href="#">Contact us</a><br />
          <a href="#">Support portal</a><br />
          <a href="#">How to file a complaint?</a><br />
          <a href="#">Status of your complaints</a><br />
          <a href="#">Bulletin</a><br />
          <a href="#">Circular</a><br />
          <a href="#">Z-Connect blog</a><br />
          <a href="#">Downloads</a>
        </div>

        <div className="col-md-2">
          <h6><b>Company</b></h6>
          <a href="#">About</a><br />
          <a href="#">Philosophy</a><br />
          <a href="#">Press & media</a><br />
          <a href="#">Careers</a><br />
          <a href="#">Zerodha Cares (CSR)</a><br />
          <a href="#">Zerodha.tech</a><br />
          <a href="#">Open source</a>
        </div>

        <div className="col-md-3">
          <h6><b>Quick links</b></h6>
          <a href="#">Upcoming IPOs</a><br />
          <a href="#">Brokerage charges</a><br />
          <a href="#">Market holidays</a><br />
          <a href="#">Economic calendar</a><br />
          <a href="#">Calculators</a><br />
          <a href="#">Markets</a><br />
          <a href="#">Sectors</a>
        </div>
      </div>

      <div style={{ marginTop: "40px", fontSize: "12px", color: "#777", lineHeight: "1.8" }}>
        <p>
          Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration no.: INZ000031633
          CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019
          Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; SEBI Registration no.: INZ000038238
          Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
          J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking
          please write to <a href="mailto:complaints@zerodha.com">complaints@zerodha.com</a>, for DP related to{" "}
          <a href="mailto:dp@zerodha.com">dp@zerodha.com</a>.
        </p>
        <p>
          Procedure to file a complaint on <b>SEBI SCORES</b>: Register on SCORES portal. Mandatory details for filing
          complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances
        </p>
        <p>
          <b>Smart Online Dispute Resolution</b> | <b>Grievances Redressal Mechanism</b>
        </p>

        <p>
          Investments in securities market are subject to market risks; read all the related documents carefully before
          investing.
        </p>
      </div>
    </div>
  );
}

export default Footer;
