import React from "react";
import Header from "../../components/header";
import Footer from ".";

const TermsandPolicy = () => {
  return (
    <>
      <Header />
      <div className="container mt-4">
        <h1>Terms and Policy</h1>
        <ul className="">
          <li className="list-group-item">Term 1: Your data is kept secure.</li>
          <li className="list-group-item">
            Term 2: We do not share your information with third parties.
          </li>
          <li className="list-group-item">
            Term 3: You can opt out of emails at any time.
          </li>
          <li className="list-group-item">
            Term 4: All transactions are encrypted.
          </li>
          <li className="list-group-item">
            Term 5: Updates to policies will be communicated in advance.
          </li>
        </ul>
      </div>
      <div className="mt-5">
        <Footer />
      </div>
    </>
  );
};

export default TermsandPolicy;
