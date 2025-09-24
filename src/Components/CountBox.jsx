import React from "react";
import Container from "./Container";

const CountBox = ({data}) => {
  // console.log(data);
  const pendingData = data.filter(element=> element.status == 'Pending');
  const submittedData = data.filter(element=> element.status == 'Submitted');
  const reviewedData = data.filter(element=> element.status == 'Reviewed');
console.log({pendingData, submittedData, reviewedData});

  return (
    <div>
      <Container>
        <div className="grid grid-cols-3 gap-5 my-12">
          <div className="rounded-md p-7 text-white  h-[250px] bg-gray-600 flex flex-col justify-center items-center">
            <h2 className="font-cold text-3xl mb-4">Pending</h2>
            <p className="font-semibold text-2xl">{pendingData.length}</p>
          </div>
          <div className="rounded-md p-7 text-white  h-[250px] bg-purple-600 flex flex-col justify-center items-center">
            <h2 className="font-cold text-3xl mb-4">Submitted</h2>
            <p className="font-semibold text-2xl">{submittedData.length}</p>
          </div>
          <div className="rounded-md p-7 text-white  h-[250px] bg-teal-600 flex flex-col justify-center items-center">
            <h2 className="font-cold text-3xl mb-4">Reviewed</h2>
            <p className="font-semibold text-2xl">{reviewedData.length}</p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CountBox;
