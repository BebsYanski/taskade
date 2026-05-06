import React from "react";
type personName = {
  first: string;
  last: string;
};
type Props = {
  names: personName[];
};

const PersonList = (props: Props) => {
  return (
    <div>
      {props.names.map((name) => {
        return (
          <h3 key={name.first}>
            {name.first} {name.last}
          </h3>
        );
      })}
    </div>
  );
};

export default PersonList;
