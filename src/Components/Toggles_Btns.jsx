import React from "react";
import Container from "./Container";

const Toggles_Btns = ({ setToggleStatus, toggleStatus }) => {
  const btns = ["ALL", "Pending", "Submitted", "Reviewed"];
  return (
    <div>
      <Container>
        <div className="text-right mb-12">
          {btns.map((btn, ind) => {
            return (
              <button
                key={ind}
                onClick={() => setToggleStatus(btn)}
                className={`toggle-btn ${ind == 0 && "rounded-l-md"} ${ind == btns.length-1 && 'rounded-r-md'} ${
                  toggleStatus == btn && "!bg-purple-500 !text-white"
                }`}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default Toggles_Btns;
