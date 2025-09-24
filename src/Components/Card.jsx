import React from "react";

const Card = ({issue, data, setData}) => {

const handleClick = () =>{
    
    const currentData = data.find(elem => elem.ticketId == issue.ticketId);
    if(currentData.status == 'Pending'){
        currentData.status = 'Submitted';
    }else if( currentData.status == 'Submitted'){
        currentData.status = 'Reviewed'
    }

    
    const restData = data.filter(elem=> elem.ticketId != issue.ticketId);
    console.log({currentData, restData});
    setData([currentData, ...restData])

}

  return (
    <div>
      <div className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4"
      onClick={handleClick}>
        <div>
          <img
            className="h-20 w-20 rounded-full"
            src={issue.userImg}
            alt={issue.requestedBy}
            title={issue.requestedBy}
          />
          <h2 className="font-semibold text-lg">{issue.requestedBy}</h2>
        </div>
        <div className="flex justify-between">
          <h2 className="font-bold text-3xl">{issue.subject}</h2>
          <div>
            <span
              className={`font-semibold px-1 py-2 rounded-sm mr-2  
                    ${
                      issue.priority == "High"
                        ? "text-red-500 bg-red-100"
                        : issue.priority == "Medium"
                        ? "text-yellow-500 bg-yellow-100"
                        : "bg-green-100 text-green-500"
                    }`}
            >
              {issue.priority}
            </span>
            <span
              className={`font-semibold px-1 py-2 rounded-sm mr-2  
                    ${
                      issue.status == "Pending"
                        ? "text-red-500 bg-red-100"
                        : issue.status == "Submitted"
                        ? "text-yellow-500 bg-yellow-100"
                        : "bg-green-100 text-green-500"
                    }`}
            >
              {issue.status}
            </span>
          </div>
        </div>
        <p className="text-lg text-slate-700">{issue.description}</p>
      </div>
    </div>
  );
};

export default Card;
