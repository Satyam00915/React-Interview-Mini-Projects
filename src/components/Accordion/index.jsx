import React, { useState } from "react";
import data from "./data";
import "./styles.css";

// single selection
// multiple selection

export const Accordion = () => {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);

  const [multiple, setMultiple] = useState([]);

  //Single Selection
  function handleSingleClick(getCurrentID) {
    setSelected(selected === getCurrentID ? null : getCurrentID);
  }

  function handleMultiSelection(currentId) {
    if (multiple.includes(currentId)) {
      setMultiple(multiple.filter((id) => currentId !== id));
    } else {
      setMultiple([...multiple, currentId]);
    }
  }

  return (
    <div className="wrapper">
      <button
        onClick={() => {
          setEnableMultiSelection((c) => !c);
        }}
      >
        Enable MultiSelection
      </button>
      <div className="accordian">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item">
              <div
                onClick={() =>
                  enableMultiSelection
                    ? handleMultiSelection(dataItem.id)
                    : handleSingleClick(dataItem.id)
                }
                className="title"
              >
                <h3>{dataItem.question}</h3>
                <span>+</span>
              </div>
              {!enableMultiSelection && selected === dataItem.id ? (
                <div className="content">{dataItem.answer}</div>
              ) : null}
              {enableMultiSelection &&
                multiple.map((id) => {
                  if (dataItem.id === id) {
                    return <div className="content">{dataItem.answer}</div>;
                  }
                })}
            </div>
          ))
        ) : (
          <div>No Data found</div>
        )}
      </div>
    </div>
  );
};
