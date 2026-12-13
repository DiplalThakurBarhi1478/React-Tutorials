import { accordionData } from "./data";
import { useState } from "react";
import "./Accordian.css";

function Accordian() {
  const [selected, setSelected] = useState<number>(0);
  const [enableMultipleSelection, setEnableMultipleSelection] =
    useState<boolean>(false);
  const [multiple, setMultiple] = useState<number[]>([]);

  //solved the single selection
  function handleSingleSelection(getItemId: number) {
    setSelected(getItemId === selected ? 0 : getItemId);
  }

  //solved the multiple selection
  function handleMultipleSelection(getItemId: number) {
    let cpyMultiple = [...multiple];

    let findIndexOfCurrentId = cpyMultiple.indexOf(getItemId);

    //console.log(findIndexOfCurrentId);
    if (findIndexOfCurrentId === -1) {
      cpyMultiple.push(getItemId);
    } else {
      cpyMultiple.splice(findIndexOfCurrentId, 1);
    }
    setMultiple(cpyMultiple);
    //console.log(selected, multiple);
  }

  return (
    <>
      <div className="wrapper">
        <button
          className="multipleSelctionBtn"
          onClick={() => setEnableMultipleSelection(!enableMultipleSelection)}
        >
          Multiple Selection
        </button>

        {accordionData && accordionData.length > 0 ? (
          accordionData.map((dataItem) => (
            <div key={dataItem.id} className="item">
              <div
                className="accordian"
                onClick={
                  enableMultipleSelection
                    ? () => handleMultipleSelection(dataItem.id)
                    : () => handleSingleSelection(dataItem.id)
                }
              >
                <h3 className="title">{dataItem.question}</h3>
                <span>+</span>
              </div>
              <div>
                {enableMultipleSelection
                  ? multiple.indexOf(dataItem.id) !== -1 && (
                      <div>{dataItem.answer}</div>
                    )
                  : selected === dataItem.id && <div>{dataItem.answer}</div>}
              </div>
            </div>
          ))
        ) : (
          <h1>No data found.</h1>
        )}
      </div>
    </>
  );
}

export default Accordian;
