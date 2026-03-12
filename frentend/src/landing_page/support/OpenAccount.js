import React from 'react';

function OpenAccount() {
  return (
    <>
      <div
        className="container p-5 mb-1"
        style={{ marginTop: "-100px" }}
      >
        <div className="row text-center">
          <h1 className="mt-3">Open a Zerodha Account</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds and more
          </p>
          <button
            className="p-2 btn btn-primary"
            style={{ width: "20%", margin: "0 auto" }}
          >
            Signup Now
          </button>
        </div>
      </div>
    </>
  );
}

export default OpenAccount;
