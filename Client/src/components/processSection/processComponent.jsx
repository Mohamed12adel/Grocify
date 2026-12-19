import "./processComponenet.css";

export function ProcessComponent({
  processNumber,
  processIcon,
  processTitle,
  processDescription,
}) {
  let processClass;
  if (processNumber === 1) {
    processClass = "process1";
  } else if (processNumber === 2) {
    processClass = "process2";
  } else if (processNumber === 3) {
    processClass = "process3";
  } else {
    processClass = "process4";
  }

  return (
    <div className={processClass}>
      <div className="number-container">
        <h1>{processNumber}</h1>
      </div>
      <div className="process-info">
        <div className="processIcon">{processIcon}</div>
        <div>
          <h2 className="processTitle">{processTitle}</h2>
          <p className="process-description">{processDescription}</p>
        </div>
      </div>
    </div>
  );
}
