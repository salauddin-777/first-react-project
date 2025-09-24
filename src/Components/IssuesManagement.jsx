import React, { use } from "react";
import { useState } from "react";
import Toggles_Btns from "./Toggles_Btns";
import CountBox from "./CountBox";
import Container from "./Container";
import Card from "./Card";

const IssuesManagement = ({ fetchPromise }) => {
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData); 
  // console.log(initialData);
  const [toggleStatus, setToggleStatus] = useState("ALL");

  const filteredData =
    toggleStatus == "ALL"
      ? data
      : data.filter((element) => element.status == toggleStatus);
  console.log(filteredData);

  return (
    <div>
      <CountBox data={data}></CountBox>

      <Toggles_Btns
        setToggleStatus={setToggleStatus}
        toggleStatus={toggleStatus}
      ></Toggles_Btns>
      <Container>
        { filteredData.length == 0? <h2 className="font-bold text-4xl text-center my-10">No Data Here ...</h2> :
          <div className="grid grid-cols-3 gap-3 mb-6">
          {filteredData.map((issue, ind) => (
            <Card key={ind} issue={issue} data={data} setData={setData}></Card>
          ))}
        </div>}
      </Container>
    </div>
  );
};

export default IssuesManagement;
