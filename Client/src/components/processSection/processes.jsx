import { ProcessComponent } from "./processComponent";
import "./processes.css";
import { Sprout, Factory, Award, Truck } from "lucide-react";

export function ProcessSection() {
  const processes = [
    {
      number: 1,
      icon: <Sprout size={24} color="white" />,
      title: "Sourcing",
      description: "It is a long established fact that a reader",
    },
    {
      number: 2,
      icon: <Factory size={24} color="white" />,
      title: "Manufacturing",
      description: "It is a long established fact that a reader",
    },
    {
      number: 3,
      icon: <Award size={24} color="white" />,
      title: "Quality Control",
      description: "It is a long established fact that a reader",
    },
    {
      number: 4,
      icon: <Truck size={24} color="white" />,
      title: "Logistics",
      description: "It is a long established fact that a reader",
    },
  ];
  return (
    <div className="process-container">
      <div>
        <h1 className="process-title">
          <span>Our</span> Process
        </h1>
      </div>
      <div className="processes">
        {processes.map((el) => {
          return (
            <ProcessComponent
              processNumber={el.number}
              processIcon={el.icon}
              processTitle={el.title}
              processDescription={el.description}
            />
          );
        })}
      </div>
    </div>
  );
}
